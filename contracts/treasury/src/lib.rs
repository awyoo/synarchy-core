#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, token, Address, Env, String};

#[contracttype]
pub enum DataKey {
    Admin,
    GovernanceContract,
    Token,
    Allocation(u64),
}

#[contracttype]
#[derive(Clone)]
pub struct Allocation {
    pub proposal_id: u64,
    pub recipient: Address,
    pub amount: i128,
    pub description: String,
    pub executed: bool,
}

#[contract]
pub struct TreasuryContract;

#[contractimpl]
impl TreasuryContract {
    pub fn initialize(env: Env, admin: Address, governance_contract: Address, token: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::GovernanceContract, &governance_contract);
        env.storage().instance().set(&DataKey::Token, &token);
    }

    /// Queue a fund allocation — only callable by the governance contract after a passed proposal.
    pub fn queue_allocation(
        env: Env,
        proposal_id: u64,
        recipient: Address,
        amount: i128,
        description: String,
    ) {
        if amount <= 0 {
            panic!("amount must be positive");
        }

        let governance: Address =
            env.storage().instance().get(&DataKey::GovernanceContract).unwrap();
        governance.require_auth();

        // Prevent double-queuing the same proposal
        if env.storage().persistent().has(&DataKey::Allocation(proposal_id)) {
            panic!("allocation already queued");
        }

        env.storage().persistent().set(
            &DataKey::Allocation(proposal_id),
            &Allocation { proposal_id, recipient, amount, description, executed: false },
        );
    }

    /// Execute a queued allocation — admin-gated.
    pub fn execute_allocation(env: Env, proposal_id: u64) {
        let admin: Address = env.storage().instance().get(&DataKey::Admin).unwrap();
        admin.require_auth();

        let mut allocation: Allocation = env
            .storage()
            .persistent()
            .get(&DataKey::Allocation(proposal_id))
            .expect("allocation not found");

        if allocation.executed {
            panic!("already executed");
        }

        let token_addr: Address = env.storage().instance().get(&DataKey::Token).unwrap();
        token::Client::new(&env, &token_addr).transfer(
            &env.current_contract_address(),
            &allocation.recipient,
            &allocation.amount,
        );

        allocation.executed = true;
        env.storage().persistent().set(&DataKey::Allocation(proposal_id), &allocation);
    }

    pub fn balance(env: Env) -> i128 {
        let token_addr: Address = env.storage().instance().get(&DataKey::Token).unwrap();
        token::Client::new(&env, &token_addr).balance(&env.current_contract_address())
    }
}
