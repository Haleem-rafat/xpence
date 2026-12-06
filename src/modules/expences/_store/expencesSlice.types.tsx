import {
  TCardFilteredTransactionCountResponse,
  TCompanyCardTransactionResponse,
} from '../_api/expences.types';

export type TTransactionOpenedInfo = {
  userId: string;
  cardId: string;
  transactionId: string;
  tag?: string;
  note?: string;
  drawerContent?: EDrawerContent;
};

export enum EDrawerContent {
  TRAN_DETAILS = 'TRAN_DETAILS',
  ATTACH_NOTE = 'ATTACH_NOTE',
  ATTACH_TAG = 'ATTACH_TAG',
  ATTACH_RECEIPT = 'ATTACH_RECEIPT',
}

export enum ERole {
  NO_COMPANY = 'NoCompany',
  SOLE_FOUNDER = 'SoleFounder',
  CO_FOUNDER = 'CoFounder',
  INVERSTOR = 'Investor',
  EMPLOYEE = 'Employee',
  FREE_LANCER = 'Freelancer',
  SHARE_HOLDER = 'Shareholder',
}

export enum EProcessingStatus {
  CREATED = 'Created',
  PROCESSING = 'Processing',
  APPROVED = 'Approved',
  APPROVED_AND_CHARGED = 'ApprovedAndCharged',
  DECLINED = 'Declined',
  CANCELED = 'Canceled',
  CANCELED_BY_EMPLOYEE = 'CanceledByEmployee',
  CANCELED_BY_RECONCILATION = 'CanceledByReconciliation',
  ERROR = 'Error',
}

export enum ETopUpType {
  NONE = 'None',
  TAP = 'TAP',
  XPENCE_CARD = 'XpenceCard',
  BANK = 'Bank',
  WALLET = 'Wallet',
}

export enum EDateRange {
  THIS_MONTH = 'thisMonth',
  LAST_2_MONTHS = 'last2Months',
  LAST_3_MONTHS = 'last3Months',
  CUSTOM = 'custom',
  UNSET = '',
}

export interface ITopUpRequest {
  PhotoThumbnailUrl: string;
  PhotoUrl: string;
  Title: string;
  Balance: number;
  FirstName: string;
  LastName: string;
  RoleInBusiness: ERole;
  Id: string;
  BusinessId: string;
  UserId: string;
  TargetCardId: string;
  TargetCardLast4Digits: string;
  SourceCardLast4Digits: string;
  ProcessingStatus: EProcessingStatus;
  Amount: number;
  PaidAmount: number;
  CurrencyCode: string;
  CreatedDate: string;
}

export interface ITopUpRequestDetailed {
  Id: string;
  BusinessId: string;
  UserId: string;
  ApprovalUserId: string;
  TargetCardId: string;
  TargetCardLast4Digits: string;
  SourceCardLast4Digits: string;
  ApprovalUserFirstName: string;
  ApprovalUserLastName: string;
  RequestedUserFirstName: string;
  RequestedUserLastName: string;
  TopUpType: ETopUpType;
  ProcessingStatus: EProcessingStatus;
  Note: string;
  DeclineReason: string;
  Amount: number;
  PaidAmount: number;
  Balance: number;
  CreatedDate: string;
  UpdatedDate: string;
  FileName: string;
  MimeType: string;
  File: string;
  Thumbnail: string;
  CurrencyCode: string;
  Code: string;
  TopUpReferenceId: string;
}

export enum ETransactionType {
  ALL = 'All',
  IN = 'Credit',
  OUT = 'Debit',
  NONE = '',
}

export interface IDateRangeType {
  from: string;
  to: string;
}
export interface IFilterValues {
  transactionType?: ETransactionType;
  datePeriod?: IDateRangeType;
  dateRange?: EDateRange;
  page?: number;
  pageSize?: number;
}

export enum ETransactionsFilter {
  WITHOUT_NOTES = 'WithoutNotes',
  WITHOUT_RECEIPT = 'WithoutReceipt',
  WITHOUT_NOTE_AND_RECEIPT = 'WithoutNoteAndReceipt',
}

export interface IFilteredTransactionsFilter {
  filter: ETransactionsFilter;
  page?: number;
  pageSize?: number;
}

export interface IExpencesState {
  loadingAllCompanyCardTransactions: boolean;
  allCompanyCardTransactions: TCompanyCardTransactionResponse;
  filteredTransactionsCount: TCardFilteredTransactionCountResponse;
  transactionOpenedInfo: TTransactionOpenedInfo;
  topUpRequests: ITopUpRequest[];
  topUpOpenedInfo: ITopUpRequestDetailed | null;
  filterValues: IFilterValues;
}

export type TNoteUpdateDto = {
  note: string;
  hasNotes: boolean;
  transactionId: string;
};

export type TTagUpdateDto = {
  tag: string;
  hasTag: boolean;
  transactionId: string;
};

export type TAttachmentUpdateDto = {
  hasAttachment: boolean;
  transactionId: string;
};
