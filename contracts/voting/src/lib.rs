#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env};

#[contracttype]
pub enum DataKey {
    Vote(u64, Address), // (proposal_id, voter)
    GovernanceContract,
    TokenContract,
}

#[contracttype]
#[derive(Clone)]
pub struct VoteRecord {
    pub voter: Address,
    pub proposal_id: u64,
    pub support: bool,
    pub weight: i128,
}

#[contract]
pub struct VotingContract;

#[contractimpl]
impl VotingContract {
    pub fn initialize(env: Env, governance_contract: Address, token_contract: Address) {
        if env.storage().instance().has(&DataKey::GovernanceContract) {
            panic!("already initialized");
        }
        env.storage().instance().set(&DataKey::GovernanceContract, &governance_contract);
        env.storage().instance().set(&DataKey::TokenContract, &token_contract);
    }

    pub fn cast_vote(env: Env, voter: Address, proposal_id: u64, support: bool) {
        voter.require_auth();

        let vote_key = DataKey::Vote(proposal_id, voter.clone());
        if env.storage().persistent().has(&vote_key) {
            panic!("already voted");
        }

        // Weight = voter's token balance (read from token contract)
        let token: Address = env.storage().instance().get(&DataKey::TokenContract).unwrap();
        let weight: i128 = env.invoke_contract(
            &token,
            &soroban_sdk::Symbol::new(&env, "balance"),
            soroban_sdk::vec![&env, voter.to_val()],
        );

        if weight <= 0 {
            panic!("no voting power");
        }

        let record = VoteRecord { voter: voter.clone(), proposal_id, support, weight };
        env.storage().persistent().set(&vote_key, &record);

        // Notify governance contract
        let governance: Address = env.storage().instance().get(&DataKey::GovernanceContract).unwrap();
        let _: () = env.invoke_contract(
            &governance,
            &soroban_sdk::Symbol::new(&env, "record_vote"),
            soroban_sdk::vec![
                &env,
                proposal_id.into(),
                support.into(),
                weight.into(),
            ],
        );
    }

    pub fn get_vote(env: Env, proposal_id: u64, voter: Address) -> Option<VoteRecord> {
        env.storage().persistent().get(&DataKey::Vote(proposal_id, voter))
    }
}
