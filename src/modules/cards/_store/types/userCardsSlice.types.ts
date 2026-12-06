import { TCardPermissionsState } from 'modules/cards/_api/cardControls/cardsControls.types';
import { TCard, TCardLimit, TTeamMemberCard } from 'modules/cards/_api/cards/cards.types';

export interface IAccountWallet {
  BusinessName: string;
  MaxBalanceLimit: number;
  Id: string;
  BusinessId: string;
  CurrencyCode: string;
  CountryCode: string;
  Balance: number;
  Code: string;
  IBAN: string;
  Status: string;
  BalanceUpdatedAt: string;
  CreatedAt: string;
  UpdatedAt: string;
  Nickname: string;
}

export interface IUserCardsState {
  userCardsById: TCard[] | TTeamMemberCard[];
  allUserCardsByIdLoading: boolean;
  cardShown: TCard | TTeamMemberCard;
  cardLimit: TCardLimit;
  cardLimitLoading: boolean;
  cardPermissions: TCardPermissionsState;
  cardStateLoading: boolean;
  toggleLoading: boolean;
}
