import { TXpenceCategory } from 'modules/cards/_api/cardControls/cardsControls.types';
import { IconProps } from 'components';

export type Category = {
  icon: IconProps['name'];
  title: string;
  descriptionEnabled: JSX.Element;
  descriptionDisabled: JSX.Element;
  xpenceCCName: TXpenceCategory;
  editable: boolean;
};

export type TransactionDashboardCardType = {
  icon: IconProps['name'];
  title: string;
  amount: string | number;
};
