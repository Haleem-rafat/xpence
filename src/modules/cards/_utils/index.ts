import { ECardState, ECardType } from 'enums/cardStateEnums';
import { TCard, TTeamMemberCard } from 'modules/cards/_api/cards/cards.types';
import {
  TCardControlPermission,
  TCardPermissionsState,
} from 'modules/cards/_api/cardControls/cardsControls.types';
import { PermissionControlLimit } from '../_components/setControls/transactionsControlLimit/transactionsControlLimitData';

export const getCardBalance = (id: string, cards: TTeamMemberCard[] | TCard[]) => {
  return cards?.find((card: TTeamMemberCard | TCard) => card?.Id === id)?.Balance;
};

const VIRTUAL_PERMISSIONS: Array<TCardControlPermission> = [
  'OnlineTransactions',
  'InternationalTransactions',
];

const PLASTIC_PERMISSIONS: Array<TCardControlPermission> = [
  'PosTransactions',
  'ContactlessTransactions',
  'AtmTransactions',
  'OnlineTransactions',
  'InternationalTransactions',
];

export const getPermissionsControlsByCardType = (
  cardType: ECardType,
  transactions: Array<PermissionControlLimit>,
) => {
  switch (cardType) {
    case ECardType.PALSTIC:
      return transactions.filter(transaction =>
        PLASTIC_PERMISSIONS.includes(transaction.transactionName),
      );
    case ECardType.VIRTUAL:
    default:
      return transactions.filter(transaction =>
        VIRTUAL_PERMISSIONS.includes(transaction.transactionName),
      );
  }
};

export const isAllControlsAreActive = (
  cardsPermissions: TCardPermissionsState,
  cardType: ECardType,
) => {
  switch (cardType) {
    case ECardType.PALSTIC:
      return (
        cardsPermissions.AtmTransactionsAllowed &&
        cardsPermissions.OnlineTransactionsAllowed &&
        cardsPermissions.InternationalTransactionsAllowed
      );
    case ECardType.VIRTUAL:
    default:
      return (
        cardsPermissions.PosTransactionsAllowed &&
        cardsPermissions.ContactlessTransactionsAllowed &&
        cardsPermissions.AtmTransactionsAllowed &&
        cardsPermissions.OnlineTransactionsAllowed &&
        cardsPermissions.InternationalTransactionsAllowed
      );
  }
};
