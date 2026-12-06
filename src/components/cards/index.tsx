import './assets/css/card-styles.css';
import 'components/cards/assets/css/card-styles.css';

import { ECardState } from 'enums/cardStateEnums';

import classNames from 'classnames';
import { CardProps } from './cards.types';
import CardBasic from './CardBasic';
import CardWithCardNumber from './CardWithCardNumber';
import BlockedCard from './BlockedCard';
import CardBalance from './CardBalance';
import FrozenCard from './FrozenCard';

export const Card: React.FC<CardProps> = ({
  childClassName,
  size = 'medium',
  cardType,
  cardState = ECardState.BALANCE,

  ...props
}) => {
  const childClassNames = classNames(childClassName, {
    'flex flex-col justify-end mb-5': [ECardState.BASIC, ECardState.INACTIVE].includes(cardState),
    'pb-[26px] pt-[20px]':
      ![ECardState.ACTIVE].includes(cardState) &&
      ![ECardState.BASIC, ECardState.INACTIVE].includes(cardState),
  });
  const cardBodyProps = {
    ...props,
    size,
    cardType,
    cardState,
    childClassName: childClassNames,
  };

  switch (cardState) {
    case ECardState.BASIC:
    case ECardState.INACTIVE:
      return <CardBasic {...cardBodyProps} />;
    case ECardState.ACTIVE:
      return <CardWithCardNumber {...cardBodyProps} />;
    case ECardState.BLOCKED:
      return <BlockedCard {...cardBodyProps} />;
    case ECardState.FROZEN:
      return <FrozenCard {...cardBodyProps} />;
    default:
      return <CardBalance {...cardBodyProps} />;
  }
};
