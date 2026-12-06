import { ECardState, ECardType } from 'enums/cardStateEnums';

type sizeValues = 'small' | 'medium' | 'large';

export interface CardBalanceProps extends CardBodyProps {
  balance?: number;
  currency?: string;
  holderName?: string;
}
export interface CardProps
  extends CardBodyProps,
    CardBalanceProps,
    CardBasicProps,
    CardWithCardNumberProps,
    BlockedCardProps {}

export interface CardBodyProps {
  cardState: ECardState;
  cardType: ECardType;
  children?: JSX.Element[] | JSX.Element;
  className?: string;
  childClassName?: string;
  size: sizeValues;
  cardName: string;
  cardNumber?: string;
  onEdit?: () => void;
  isGrayed?: boolean;
  CardNumberHidden?: boolean;
  lastFourDigits?: string;
  allCardNumber?: string[];
  cvv?: string;
  expiry?: string;
  viewEditPen?: boolean;
}

export interface CardBasicProps extends CardBodyProps {
  holderName?: string;
}

export interface CardWithCardNumberProps extends CardBodyProps {
  expiryDate?: string;
  secured?: boolean;
}

export interface BlockedCardProps extends CardBodyProps, CardBalanceProps {}

export interface FrozenCardProps extends CardBodyProps, CardBalanceProps {}
