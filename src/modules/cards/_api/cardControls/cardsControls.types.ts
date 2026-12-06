type TXpenceCategory =
  | 'Unknown'
  | 'Entertainment'
  | 'EquipmentAndMaterials'
  | 'Marketing'
  | 'Transportation'
  | 'Services'
  | 'Meals'
  | 'Office'
  | 'Phone'
  | 'Software'
  | 'Travel'
  | 'Cash'
  | 'TopUp'
  | 'Top-up';

type TCardControlPermission =
  | 'OnlineTransactions'
  | 'InternationalTransactions'
  | 'PosTransactions'
  | 'AtmTransactions'
  | 'ContactlessTransactions'
  | 'XpenceCategoriesControl';

type TCardControl =
  | 'PosTransactionsAllowed'
  | 'ContactlessTransactionsAllowed'
  | 'AtmTransactionsAllowed'
  | 'OnlineTransactionsAllowed'
  | 'InternationalTransactionsAllowed';

type TCategoriesAllowances = {
  XpenceCc: TXpenceCategory;
  CategoryAllowed: boolean;
};

type TCardPermissionsState = {
  CardId: string;
  OnlineTransactionsAllowed: boolean;
  InternationalTransactionsAllowed: boolean;
  PosTransactionsAllowed: boolean;
  AtmTransactionsAllowed: boolean;
  ContactlessTransactionsAllowed: boolean;
  CardLimitAmountEnabled: boolean;
  CardLimitAmount: number;
  PosTransactionLimitEnabled: boolean;
  PosTransactionMaxAmount: number;
  XpenceCategoriesControlOn: boolean;
  CategoriesAllowances: TCategoriesAllowances[];
};

type TCategoryState = {
  Category: TXpenceCategory;
  AllTransactionsAllowed: boolean;
};

type TUpdateCategoryBody = {
  data: TCategoryState;
  cardId: string;
};

type TTransactionState = {
  CardControlPermissionType: TCardControlPermission;
  AllTransactionsAllowed: boolean;
};

type TUpdateTransactionBody = {
  data: TTransactionState;
  cardId: string;
};

type TLimitTypes =
  | 'BalanceMaxAmount'
  | 'POsTransactionsMaxAmount'
  | 'POsTransactionsCount'
  | 'POsSingleTransactionMaxAmount'
  | 'CashTransactionsMaxAmount'
  | 'CashTransactionsCount'
  | 'CashSingleTransactionMaxAmount'
  | 'POsInternationalTransactionsMaxAmount'
  | 'POsInternationalTransactionsCount'
  | 'POsSingleInternationalTransactionMaxAmount'
  | 'CashInternationalTransactionsMaxAmount'
  | 'CashInternationalTransactionsCount'
  | 'CashSingleInternationalTransactionMaxAmount'
  | 'InternetTransactionsMaxAmount'
  | 'InternetTransactionsCount'
  | 'InternetSingleTransactionMaxAmount';

type TUpdateControlLimitData = {
  headers: {
    cardId: string;
    limitType: TLimitTypes;
  };
  body: {
    Enabled: boolean;
    value: number;
  };
};

export type {
  TCardControlPermission,
  TCardPermissionsState,
  TCategoriesAllowances,
  TCategoryState,
  TTransactionState,
  TXpenceCategory,
  TCardControl,
  TUpdateCategoryBody,
  TUpdateTransactionBody,
  TLimitTypes,
  TUpdateControlLimitData,
};
