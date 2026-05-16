#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Symbol};

#[contracttype]
#[derive(Clone)]
pub enum ProposalStatus {
    Pending,
    Active,
    Passed,
    Rejected,
    Executed,
}

#[contracttype]
#[derive(Clone)]
pub struct Proposal {
    pub id: u64,
    pub proposer: Address,
    pub title: String,
    pub description: String,
    pub status: ProposalStatus,
    pub votes_for: i128,
    pub votes_against: i128,
    pub created_at: u64,
    pub voting_end: u64,
    pub ai_recommendation: Symbol, // "approve" | "reject" | "abstain"
}

#[contracttype]
pub enum DataKey {
    Proposal(u64),
    ProposalCount,
    Admin,
    VotingContract,
    VotingPeriod,
    QuorumBps,   // basis points, e.g. 1000 = 10%
    ApprovalBps, // basis points, e.g. 5100 = 51%
}

#[contract]
pub struct GovernanceContract;

#[contractimpl]
impl GovernanceContract {
    pub fn initialize(
        env: Env,
        admin: Address,
        voting_contract: Address,
        voting_period_secs: u64,
        quorum_bps: u32,
        approval_bps: u32,
    ) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::VotingContract, &voting_contract);
        env.storage().instance().set(&DataKey::VotingPeriod, &voting_period_secs);
        env.storage().instance().set(&DataKey::QuorumBps, &quorum_bps);
        env.storage().instance().set(&DataKey::ApprovalBps, &approval_bps);
        env.storage().instance().set(&DataKey::ProposalCount, &0u64);
    }

    pub fn submit_proposal(env: Env, proposer: Address, title: String, description: String) -> u64 {
        proposer.require_auth();

        let count: u64 = env.storage().instance().get(&DataKey::ProposalCount).unwrap_or(0);
        let id = count + 1;
        let voting_period: u64 = env.storage().instance().get(&DataKey::VotingPeriod).unwrap();

        let proposal = Proposal {
            id,
            proposer,
            title,
            description,
            status: ProposalStatus::Active,
            votes_for: 0,
            votes_against: 0,
            created_at: env.ledger().timestamp(),
            voting_end: env.ledger().timestamp() + voting_period,
            ai_recommendation: Symbol::new(&env, "abstain"),
        };

        env.storage().persistent().set(&DataKey::Proposal(id), &proposal);
        env.storage().instance().set(&DataKey::ProposalCount, &id);
        id
    }

    /// Called by the AI oracle bridge (admin-gated) to record oracle recommendation.
    pub fn set_ai_recommendation(env: Env, proposal_id: u64, recommendation: Symbol) {
        let admin: Address = env.storage().instance().get(&DataKey::Admin).unwrap();
        admin.require_auth();

        let mut proposal: Proposal = env
            .storage()
            .persistent()
            .get(&DataKey::Proposal(proposal_id))
            .expect("proposal not found");

        proposal.ai_recommendation = recommendation;
        env.storage().persistent().set(&DataKey::Proposal(proposal_id), &proposal);
    }

    /// Only callable by the voting contract. Rejects votes after the voting period ends.
    pub fn record_vote(env: Env, proposal_id: u64, support: bool, weight: i128) {
        let voting_contract: Address =
            env.storage().instance().get(&DataKey::VotingContract).unwrap();
        voting_contract.require_auth();

        let mut proposal: Proposal = env
            .storage()
            .persistent()
            .get(&DataKey::Proposal(proposal_id))
            .expect("proposal not found");

        if env.ledger().timestamp() > proposal.voting_end {
            panic!("voting period ended");
        }

        match proposal.status {
            ProposalStatus::Active => {}
            _ => panic!("proposal not active"),
        }

        if support {
            proposal.votes_for += weight;
        } else {
            proposal.votes_against += weight;
        }

        env.storage().persistent().set(&DataKey::Proposal(proposal_id), &proposal);
    }

    /// Tallies votes and sets final status. Can only be called once per proposal.
    pub fn finalize(env: Env, proposal_id: u64) -> ProposalStatus {
        let mut proposal: Proposal = env
            .storage()
            .persistent()
            .get(&DataKey::Proposal(proposal_id))
            .expect("proposal not found");

        // Guard: only Active proposals can be finalized
        match proposal.status {
            ProposalStatus::Active => {}
            _ => panic!("proposal already finalized"),
        }

        if env.ledger().timestamp() < proposal.voting_end {
            panic!("voting period not ended");
        }

        let quorum_bps: u32 = env.storage().instance().get(&DataKey::QuorumBps).unwrap();
        let approval_bps: u32 = env.storage().instance().get(&DataKey::ApprovalBps).unwrap();

        let total = proposal.votes_for + proposal.votes_against;
        let passed = total > 0
            && (proposal.votes_for * 10000 / total) >= approval_bps as i128
            && total >= quorum_bps as i128;

        proposal.status = if passed {
            ProposalStatus::Passed
        } else {
            ProposalStatus::Rejected
        };
        env.storage().persistent().set(&DataKey::Proposal(proposal_id), &proposal);
        proposal.status
    }

    pub fn get_proposal(env: Env, proposal_id: u64) -> Proposal {
        env.storage()
            .persistent()
            .get(&DataKey::Proposal(proposal_id))
            .expect("proposal not found")
    }

    pub fn proposal_count(env: Env) -> u64 {
        env.storage().instance().get(&DataKey::ProposalCount).unwrap_or(0)
    }
}
