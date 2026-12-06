import { cardStateMap, ECardState, ECardStateApiValues, ECardType } from 'enums/cardStateEnums';

export function isFrozenCard(state: ECardStateApiValues): boolean {
  const cardState = cardStateMap[state];
  return cardState === ECardState.FROZEN;
}

export function isCardInactive(state: ECardStateApiValues): boolean {
  const cardState = cardStateMap[state];
  return cardState === ECardState.INACTIVE;
}

export const getBgWhenCardHiddenClassName = (
  cardType: ECardType,
  cardState: ECardState,
): string => {
  if (cardType === ECardType.PALSTIC && cardState === ECardState.FROZEN) {
    return 'frozen-bg';
  } else if (cardType === ECardType.VIRTUAL && cardState === ECardState.FROZEN) {
    return 'frozen-bg-virtual';
  } else if (cardType === ECardType.PALSTIC) {
    return 'bg-primary-purple';
  } else return 'bg-primary-aqua-green';
};

export const getBgCardClassName = (
  cardType: ECardType,
  cardState: ECardState,
): string | undefined => {
  if (cardType === ECardType.PALSTIC && cardState === ECardState.FROZEN) {
    return 'frozen-bg';
  } else if (cardType === ECardType.VIRTUAL && cardState === ECardState.FROZEN) {
    return 'frozen-bg-virtual';
  } else if (cardType === ECardType.PALSTIC && cardState === ECardState.INACTIVE) {
    return 'bg-primary-purple-active';
  } else if (cardType === ECardType.VIRTUAL && cardState === ECardState.INACTIVE) {
    return 'bg-primary-purple-active';
  } else if (cardType === ECardType.PALSTIC && cardState === ECardState.BLOCKED) {
    return 'bg-secondary-dark-purple';
  } else if (cardType === ECardType.VIRTUAL && cardState === ECardState.BLOCKED) {
    return 'bg-secondary-dark-purple';
  } else if (cardType === ECardType.PALSTIC) {
    return 'bg-primary-purple';
  } else if (cardType === ECardType.VIRTUAL) {
    return 'bg-primary-aqua-green';
  } else return 'bg-gray';
};
