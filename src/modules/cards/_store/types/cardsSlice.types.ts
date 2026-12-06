import { ECardStateApiValues } from 'enums/cardStateEnums';
import { TCardsSummary, TEmployee } from 'modules/cards/_api/cards/cards.types';
import { ERole } from 'shared/types';

export interface UserCard {
  Id: string;
  FullName: string;
  CardNumber: string;
  CardExpireDate: string;
  CardStatus: ECardStateApiValues;
  Balance: number;
  CurrencyCode: string;
  CardType: string;
  RequireActivationFrom: null;
  CardProgramId: string;
  NickName: string;
}

export interface IBusinessCard extends UserCard {
  IsMyCard: boolean;
  PhotoThumbnailUrl: string;
  PhotoUrl: string;
  MaxBalance: number;
  UserId: string;
}

export interface ICreateCardForm {
  id: string;
  userId?: string | null;
  userName?: string;
  cardType: string;
  nickname: string;
  address?: string;
  password: string;
  loading: boolean;
  error: boolean;
  errorResponse: unknown;
  success: boolean;
}

export interface IActivateCardForm {
  activateCard: boolean;
  cardId: string;
  userId: string;
  password: string;
  pin: string;
}

export interface ICreateCardResult {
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
}

export interface IRequestIdForm extends Partial<TEmployee> {
  password: string;
  RoleInBusiness: ERole | '';
}

export interface ICardsState {
  allBusinessCards: IBusinessCard[];
  userCards: IBusinessCard[];
  teamCards: IBusinessCard[];
  loading: boolean;
  createCardForm: ICreateCardForm;
  activateCardForm: IActivateCardForm;
  requestIdForm: IRequestIdForm;
  cardsSummary: TCardsSummary;
}
