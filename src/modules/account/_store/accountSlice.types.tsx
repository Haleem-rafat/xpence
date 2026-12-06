import { ECountryCode } from 'constants/countries';
import { TCard, TTeamMemberCard } from 'modules/cards/_api/cards/cards.types';

import {
  TGroupedWalletOperationsByDate,
  TWallet,
  TWalletOperation,
  TWalletOperationsWithPagination,
} from 'modules/account/_api/accounts.types';

export enum EAccountDrawers {
  NONE = '',
  MONEY_TO_WALLET = 'moneyToWallet',
  MORE_SETTINGS = 'moreSettings',
  TRANSACTION_DETAILS = 'transactionDetails',
}

export enum EAddMoneyMethod {
  NONE = 'none',
  WALLET = 'wallet',
  CARD = 'card',
}

export interface IBusinessInfo {
  businessName: string;
  country: ECountryCode;
}

export interface IAccountMoveMoneyForm {
  addingMethod: EAddMoneyMethod;
  source: TCard | TTeamMemberCard | TWallet | null;
  target: TCard | TTeamMemberCard | null;
  targetLimit: number;
  amount: number;
  password: string;
  recipientName: string;
  loading: boolean;
  error: boolean;
  success: boolean;
}

export interface IAccountState {
  wallets: TWallet[];
  walletOperations: TWalletOperationsWithPagination;
  businessInfo: IBusinessInfo;
  openDrawer: EAccountDrawers;
  moveMoneyForm: IAccountMoveMoneyForm;
  openedTransaction: TWalletOperation | null;
  groupedWalletOperations: TGroupedWalletOperationsByDate[];
}
