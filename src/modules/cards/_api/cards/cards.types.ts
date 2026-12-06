import { ECurrencyCode } from 'constants/countries';
import { ECardStateApiValues, ECardType } from 'enums/cardStateEnums';
import { TCompanyCardTransaction } from 'modules/expences/_api/expences.types';
import { EBusinessPersonStatus, EFeature, ERole, IObProcessPersonState } from 'shared/types';

type TCardLimit = {
  CardLimitAmount: number;
  CurrencyCode: string;
  DailyCurrentTopupCount: number;
  DailyCurrentTopupSum: number;
  DailyMaxTopupAmount: number;
  DailyMaxTopupCount: number;
  MaxCardsPerCompany: number;
  MaxTopupAmount: number;
  MinTopupAmount: number;
  MonthlyCurrentTopupSum: number;
  MonthlyMaxTopupAmount: number;
  OwnerCardLimitAmount: number;
  POsSingleTransactionLimitAmount: number;
};

enum ETransactionStatus {
  AUTHORISED = 'Authorised',
  SETTLED = 'Settled',
  DECLINED = 'Declined',
  DELETED = 'Deleted',
}

type TTransactionStatus = (typeof ETransactionStatus)[keyof typeof ETransactionStatus];

type TCardTransactionsData = {
  CurrentPage: number;
  FirstRowOnPage: number;
  LastRowOnPage: number;
  PageCount: number;
  PageSize: number;
  Results: Array<TCompanyCardTransaction>;
  RowCount: number;
};

type TUserCardTransactionsParams = {
  page: number;
  pageSize: number;
  cardId: string;
};

type TTeamCardTransactionsParams = {
  page: number;
  pageSize: number;
  cardId: string;
  userId: string;
};

// type TCardType = 'Unknown' | 'Plastic' | 'Virtual' | 'Token'

type TCard = {
  Id: string;
  FullName: string;
  CardNumber: string;
  CardExpireDate: string;
  CardStatus: ECardStateApiValues;
  Balance: number;
  CurrencyCode: ECurrencyCode;
  CardType: ECardType;
  RequireActivationFrom: string;
  CardProgramId: string;
  NickName: string;
};

type TTeamMemberCard = {
  IsMyCard: boolean;
  PhotoThumbnailUrl: string;
  PhotoUrl: string;
  MaxBalance: number;
  UserId: string;
  Id: string;
  FullName: string;
  CardNumber: string;
  CardExpireDate: string;
  CardStatus: ECardStateApiValues;
  Balance: number;
  CurrencyCode: ECurrencyCode;
  CardType: ECardType;
  RequireActivationFrom: string;
  CardProgramId: string;
  NickName: string;
};

type TTeamMemberCardsResponse = {
  Results: Array<TTeamMemberCard>;
  CurrentPage: number;
  PageCount: number;
  PageSize: number;
  RowCount: number;
  FirstRowOnPage: number;
  LastRowOnPage: number;
};

type TFreezeCardRequest = {
  body: {
    FreezeOn: boolean;
    UserId?: string;
  };
  params: {
    cardId: string;
  };
};

type TFreezeCardResponse = {
  Id: string;
  FullName: string;
  CardNumber: string;
  CardExpireDate: string;
  CardStatus: ECardStateApiValues;
  Balance: number;
  CurrencyCode: string;
  CardType: ECardType;
  RequireActivationFrom: string;
  CardProgramId: string;
  NickName: string;
};

type TSensitiveData = {
  body: {
    Password: string;
  };
  params: {
    cardId: string;
  };
};

type TSensitiveDataResponse = {
  CardData: {
    CardPan: string;
    CVV: string;
    ExpirationDate: string;
  };
};

type TCardsSummary = {
  CardsSummary: {
    TotalBalance: number;
    TotalCardsCount: number;
    OwnerBalance: number;
    OwnerCardsCount: number;
  };
  TopUpRequestsSummary: {
    InProgressCount: number;
    InProgressTotalAmount: number;
  };
};

type TActivateCardRequest = {
  params: {
    cardId: string;
  };
  body: {
    ActivateCard: true;
    Password: string;
    Pin: string;
    UserId: string;
  };
};

type TActivateCardResponse = {
  Id: string;
  FullName: string;
  CardNumber: string;
  CardExpireDate: string;
  CardStatus: string;
  Balance: number;
  CurrencyCode: string;
  CardType: string;
  RequireActivationFrom: string;
  CardProgramId: string;
  NickName: string;
};

type TEmployee = {
  BusinessPersonGuid: string;
  UserAccountGuid: string;
  BusinessGuid: string;
  Cards: TTeamMemberCard[];
  Features: EFeature[];
  FirstName: string;
  LastName: string;
  Gender?: string;
  Email: string;
  MobileNo: string;
  Title?: string;
  PhotoUrl: string;
  PhotoThumbnailUrl: string;
  PersonRoleInBusiness: ERole;
  BusinessPersonStatus: EBusinessPersonStatus;
  ObProcessPersonStates: IObProcessPersonState[];
  Designation?: string;
};

export { ETransactionStatus };
export type {
  TCardLimit,
  TCardTransactionsData,
  TUserCardTransactionsParams,
  TTeamCardTransactionsParams,
  TCard,
  TTransactionStatus,
  TTeamMemberCardsResponse,
  TTeamMemberCard,
  TFreezeCardRequest as TFreezeCardBody,
  TFreezeCardResponse,
  TSensitiveData,
  TSensitiveDataResponse,
  TCardsSummary,
  TActivateCardRequest,
  TActivateCardResponse,
  TEmployee,
};
