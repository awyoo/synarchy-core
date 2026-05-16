import {
  Contract,
  Networks,
  TransactionBuilder,
  BASE_FEE,
  type Account,
} from "@stellar/stellar-sdk";

export interface SynarchySDKConfig {
  networkPassphrase: string;
  rpcUrl: string;
  governanceContractId: string;
  votingContractId: string;
  treasuryContractId: string;
}

export class SynarchySDK {
  private config: SynarchySDKConfig;

  constructor(config: SynarchySDKConfig) {
    this.config = config;
  }

  static testnet(overrides?: Partial<SynarchySDKConfig>): SynarchySDK {
    return new SynarchySDK({
      networkPassphrase: Networks.TESTNET,
      rpcUrl: "https://soroban-testnet.stellar.org",
      governanceContractId: "",
      votingContractId: "",
      treasuryContractId: "",
      ...overrides,
    });
  }

  governanceContract(): Contract {
    return new Contract(this.config.governanceContractId);
  }

  votingContract(): Contract {
    return new Contract(this.config.votingContractId);
  }

  treasuryContract(): Contract {
    return new Contract(this.config.treasuryContractId);
  }

  buildTx(
    sourceAccount: Account,
    operations: Parameters<TransactionBuilder["addOperation"]>[0][]
  ) {
    const builder = new TransactionBuilder(sourceAccount, {
      fee: BASE_FEE,
      networkPassphrase: this.config.networkPassphrase,
    });
    for (const op of operations) {
      builder.addOperation(op);
    }
    return builder.setTimeout(30).build();
  }
}
