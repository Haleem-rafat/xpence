import { EProgressBar } from 'enums/progressBar';
import { TCard, TTeamMemberCard } from 'modules/cards/_api/cards/cards.types';

const LAST_FOUR_DIGITS_LENGTH = 4;

export function isValidLastFourDigits(lastFourDigits: string) {
  const isLastFourDigitsNumeric = /^[0-9]+$/i.test(lastFourDigits);
  return isLastFourDigitsNumeric && lastFourDigits.length === LAST_FOUR_DIGITS_LENGTH;
}

export const getProgressBarColor = (
  progress: number,
  sufficientType: EProgressBar = EProgressBar.SUFFICIENTLY,
) => {
  if (progress < 5) return EProgressBar.CRITICAL;
  else if (progress < 25) return EProgressBar.LESS;
  else return sufficientType;
};

export function getCardBalance(id: string, cards: TTeamMemberCard[] | TCard[]) {
  return cards?.find((card: TTeamMemberCard | TCard) => card?.Id === id)?.Balance;
}
