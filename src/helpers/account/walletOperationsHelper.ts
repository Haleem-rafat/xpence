import moment from 'moment';
import { IconProps } from 'components';
import {
  EOperationReferenceType,
  EWalletOperationKind,
  TGroupedWalletOperationsByDate,
  TWalletOperation,
} from 'modules/account/_api/accounts.types';
import { EWalletOperationType } from './types';

export const groupWalletOperationsByDate = (walletOperations: TWalletOperation[]) => {
  const walletOperationsGroupedByDate = walletOperations.reduce(
    (result: { [key: string]: TWalletOperation[] }, currentValue: TWalletOperation) => {
      const date: string = currentValue.CreatedAt.slice(0, 10);
      result[date] = result[date] || [];
      result[date].push(currentValue);
      return result;
    },
    {},
  );

  const dateGroups: TGroupedWalletOperationsByDate[] = [];
  Object.keys(walletOperationsGroupedByDate).map((key: string) => {
    return dateGroups.push({
      date: moment(walletOperationsGroupedByDate[key][0]?.CreatedAt).format('LL'),
      operations: walletOperationsGroupedByDate[key],
    });
  });

  return dateGroups;
};

export const getOperationTransactionType = (
  operation: TWalletOperation | null,
): EWalletOperationType => {
  const kind = operation?.Kind;
  const referenceType = operation?.ReferenceType;

  if (kind === EWalletOperationKind.INCOMING && referenceType === EOperationReferenceType.INVOICE) {
    return EWalletOperationType.INVOICE_PAYMENT;
  }
  if (kind === EWalletOperationKind.INCOMING) {
    return EWalletOperationType.TOPUP_BY_BANK;
  }
  if (kind === EWalletOperationKind.OUTGOING) {
    return EWalletOperationType.TRANSFER_TO_CARD;
  }

  return EWalletOperationType.UNKNOWN;
};

export const getOperationIconName = (operation: EWalletOperationType): IconProps['name'] => {
  switch (operation) {
    case EWalletOperationType.TOPUP_BY_BANK:
      return 'add-money';
    default:
      return 'topup';
  }
};
