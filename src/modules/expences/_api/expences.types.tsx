import { UseMutationOptions } from '@tanstack/react-query';
import { TXpenceCategory } from 'modules/cards/_api/cardControls/cardsControls.types';
import { TTransactionStatus } from 'modules/cards/_api/cards/cards.types';
import { ETransferType } from 'modules/cards/_api/topUpFromCard/topUpFromCard.types';
import { TTransactionOpenedInfo } from 'modules/expences/_store/expencesSlice.types';

export type UploadReceiptMutationOptions =
  | Omit<
      UseMutationOptions<
        unknown,
        unknown,
        { file: File; tranInfo: TTransactionOpenedInfo },
        unknown
      >,
      'mutationKey' | 'mutationFn'
    >
  | undefined;

export type UseStringMutationOptions =
  | Omit<UseMutationOptions<unknown, unknown, string, unknown>, 'mutationKey' | 'mutationFn'>
  | undefined;

enum ETransactionRegion {
  UNKNOWN = 'Unknown',
  LOCAL = 'Local',
  FOREIGN = 'Foreign',
}

enum EOperationType {
  UNKNOWN = 'Unknown',
  POS = 'Pos',
  INTERNET = 'Internet',
  ONLINE = 'Online',
  ATM = 'Atm',
  TOP_UP = 'TopUp',
  QUERY = 'Query',
  REVERSE = 'Reverse',
  PIN_CHANGE = 'PinChange',
  TOP_UP_EXTERNAL_BAN = 'TopUpExternalBan',
  TOP_UP_FROM_CARD = 'TopUpFromCard',
  TOP_UP_LOCAL_BANK = 'TopUpLocalBank',
  TOP_UP_BY_OPERATOR = 'TopUpByOperator',
  REFUND = 'Refund',
  TOP_UP_REVERSAL = 'TopUpReversal',
  CARD_TO_CARD_DEBIT = 'CardToCardDebit',
  CARD_TO_CARD_DEBIT_BY_OWNER = 'CardToCardDebitByOwner',
  CARD_TO_CARD_DEBIT_BY_HOLDER = 'CardToCardDebitByHolder',
  CARD_TO_CARD_DEBIT_BY_MANAGER = 'CardToCardDebitByManager',
  CARD_TO_CARD_DEBIT_BY_ACCOUNTANT = 'CardToCardDebitByAccountant',
  CARD_TO_CARD_DEBIT_BY_ADMIN = 'CardToCardDebitByAdmin',
  CARD_TO_CARD_CREDIT = 'CardToCardCredit',
  CARD_TO_CARD_CREDIT_BY_OWNER = 'CardToCardCreditByOwner',
  CARD_TO_CARD_CREDIT_BY_HOLDER = 'CardToCardCreditByHolder',
  CARD_TO_CARD_CREDIT_BY_MANAGER = 'CardToCardCreditByManager',
  CARD_TO_CARD_CREDIT_BY_ACCOUNTANT = 'CardToCardCreditByAccountant',
  CARD_TO_CARD_CREDIT_BY_ADMIN = 'CardToCardCreditByAdmin',
  ACCOUNT_VERIFICATION = 'AccountVerification',
}

type TGroupedCompanyTransactionsByDate = {
  date: string;
  transactions: TCompanyCardTransaction[];
};

type TCompanyCardTransaction = {
  UserId: string;
  FirstName?: string;
  LastName?: string;
  PhotoUrl?: string;
  PhotoThumbnailUrl?: string;
  Id: string;
  CardId: string;
  TransactionDate: string;
  OperationType: string;
  Status: TTransactionStatus;
  MerchantName: string;
  Amount: number;
  CurrencyCode: string;
  ExpenseCategory: TXpenceCategory;
  HasAttachments: boolean;
  AuthCode: string;
  Note: string;
  HasNotes: boolean;
  Tag: string;
  HasTag: boolean;
  Mcc: number;
  ExternalTransactionId: string;
};

type TCompanyCardTransactionResponse = {
  Results: TCompanyCardTransaction[];
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
  FirstRowOnPage: number;
  LastRowOnPage: number;
};

type TCardFilteredTransactionCountResponse = {
  TransactionsWithoutNoteCount: number;
  TransactionsWithoutReceiptCount: number;
  TransactionsWithoutNoteAndReceiptCount: number;
};

type TAttachment = {
  Id: string;
  MimeType: string;
  Thumbnail: string;
};

type TAttachmentFile = {
  thumbnail: string;
  fileId: string;
  mimeType: string;
  file?: string;
};

type TApproveTopUpByCardRequest = {
  RequestId: string;
  SourceCardId: string;
  TargetCardId: string;
  Amount: number;
  TransferType: ETransferType;
  Password: string;
};

type TApproveTopUpByWalletRequest = {
  RequestId: string;
  WalletId: string;
  TargetCardId: string;
  Amount: number;
  TransferType: ETransferType;
  Password: string;
};

type TTransactionDetailsResponse = {
  ExpenseCategory: TXpenceCategory;
  OperationType: EOperationType;
  TransactionDate: string;
  Amount: number;
  CurrencyCode: string;
  CardholderFirstName: string;
  CardholderLastName: string;
  CardNumber: string;
  TransferReference: string;
  Status: TTransactionStatus;
  ExchangeRate: number;
  ForeighCurrencyAmount: number;
  ForeignCurrencyCode: string;
  TransactionMarkup: number;
  MerchantName: string;
  MerchantCountry: string;
  BaseAmount: number;
  Note: string;
  Tag: string;
  TransactionRegion: ETransactionRegion;
  TransactionFee: number;
  TransactionFeeForeignCurrency: string;
  RefundAmount: number;
  ReasonCode: number;
  Attachments: TAttachment[];
  AttachmentsFiles: TAttachmentFile[];
};

export { ETransactionRegion, EOperationType };

export type {
  TAttachment,
  TAttachmentFile,
  TGroupedCompanyTransactionsByDate,
  TCompanyCardTransaction,
  TCompanyCardTransactionResponse,
  TCardFilteredTransactionCountResponse,
  TTransactionDetailsResponse,
  TApproveTopUpByCardRequest,
  TApproveTopUpByWalletRequest,
};
