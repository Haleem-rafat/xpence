export enum EWalletStatus {
  NONE = 'None',
  CREATED = 'Created',
  ACTIVE = 'Active',
  ACTIVE_DEMO = 'ActiveDemo',
  SUSPENDED = 'Suspended',
  DISABLED = 'Disabled',
  CLOSED = 'Closed',
  ARCHIVED = 'Archived',
  DELETED = 'Deleted',
}

export type TWallet = {
  BusinessName: string;
  MaxBalanceLimit: number;
  Id: string;
  BusinessId: string;
  CurrencyCode: string;
  CountryCode: string;
  Balance: number;
  Code: string;
  IBAN: string;
  Status: EWalletStatus;
  BalanceUpdatedAt: string;
  CreatedAt: string;
  UpdatedAt: string;
  Nickname: string;
};

export type TWalletsWithPagination = {
  Results: TWallet[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
  FirstRowOnPage: number;
  LastRowOnPage: number;
};

export enum EWalletOperationKind {
  UNKOWN = 'Unknown',
  INCOMING = 'Incoming',
  OUTGOING = 'Outgoing',
}

export enum EWalletOperationStatus {
  NONE = 'None',
  STARTED = 'Started',
  PROCESSING = 'Processing',
  PROCESSING_FAILED = 'ProcessingFailed',
  PROCESSING_COMPLETED = 'ProcessingCompleted',
  REPLACED = 'Replaced',
  REPLACED_BY_NEXT_OPERATION = 'ReplacedByNextOperation',
  COMPLETED = 'Completed',
  COMPLETED_BUT_FAILED_TO_SETTLE = 'CompletedButFailedToSettle',
  CANCELED = 'Canceled',
  CANCELED_BY_ADMIN = 'CanceledByAdmin',
  CANCELED_BY_RECONCILIATION = 'CanceledByReconciliation',
  SETTLED = 'Settled',
  DELETED = 'Deleted',
  ERROR = 'Error',
  BLOCKED_BY_ADMIN = 'BlockedByAdmin',
}

export enum EOperationReferenceType {
  UNKOWN = 'Unknown',
  TAP = 'TAP',
  AFS_CARD = 'AfsCard',
  INVOICE = 'Invoice',
  AFS_TOPUP_REQUEST = 'AfsTopUpRequest',
  BANK = 'Bank',
  ACCOUNT_WALLET = 'AccountWallet',
}

export type TWalletOperation = {
  Id: string;
  WalletId: string;
  BusinessId: string;
  ReferenceInfo: TOperationReferenceInfo;
  Kind: EWalletOperationKind;
  Status: EWalletOperationStatus;
  Walletcode: string;
  OperationCode: string;
  CurrentBalance: number;
  Amount: number;
  CurrencyCode: string;
  CreatedAt: string;
  UpdatedAt: string;
  ReferenceType: EOperationReferenceType;
  ReferenceCode: string;
  InternalReferenceId: string;
  ExternalRefernceId: string;
};

export type TOperationReferenceInfo = {
  AuthCode: string;
  CardHolderName: string;
  CardLastFour: string;
  CardType: string;
  Nickname: string;
  TransactionId: string;
  TransactionStatus: string;
};

export type TWalletOperationsParams = {
  walletId: string;
  page: number;
  pageSize: number;
};

export type TWalletOperationsWithPagination = {
  Results: TWalletOperation[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
  FirstRowOnPage: number;
  LastRowOnPage: number;
};

export type TGroupedWalletOperationsByDate = {
  date: string;
  operations: TWalletOperation[];
};

export type TTransferMoneyFromWalletRequest = {
  WalletId: string;
  CardId: string;
  Amount: number;
  CurrencyCode: string;
  Password: string;
};
