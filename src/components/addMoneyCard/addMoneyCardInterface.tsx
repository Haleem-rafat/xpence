import { TCard, TTeamMemberCard } from 'modules/cards/_api/cards/cards.types';
import { IAccountWallet } from 'modules/cards/_store/types/userCardsSlice.types';

export enum EAddMoneyCardType {
  FROM = 'from',
  TO = 'to',
  AMOUNT = 'amount',
}

export enum EAddMoneyCardSourceType {
  VIRTUAL_CARD = 'virtualCard',
  PHYSICAL_CARD = 'physicalCard',
  WALLET = 'wallet',
}

export interface AddMoneyCardProps {
  type: EAddMoneyCardType;
  btnOnClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  source?: TCard | TTeamMemberCard | IAccountWallet | null;
  amount?: number;
  currencyCode?: string;
}

export interface AddMoneyCardSourceProps {
  btnOnClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  source: TCard | TTeamMemberCard | IAccountWallet | null | undefined;
  type: EAddMoneyCardType;
}

export interface AddMoneyCardAmountProps {
  btnOnClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  amount: number | undefined;
  currencyCode: string | undefined;
}
