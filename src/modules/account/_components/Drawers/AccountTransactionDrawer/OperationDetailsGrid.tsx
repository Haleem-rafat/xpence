import { P } from 'components';
import { getOperationTransactionType } from 'helpers/account/walletOperationsHelper';
import { TWalletOperation } from 'modules/account/_api/accounts.types';
import { EWalletOperationType } from 'helpers/account/types';

interface DataItem {
  key: string;
  value: string;
}

const _getInvoicePaymentDataItems = (transactionDetails: TWalletOperation): DataItem[] => [
  {
    key: 'Transaction type',
    value: getOperationTransactionType(transactionDetails),
  },
];

const _getTransferToCardDataItems = (transactionDetails: TWalletOperation): DataItem[] => [
  {
    key: 'Transaction type',
    value: getOperationTransactionType(transactionDetails),
  },
  {
    key: 'Card Holder',
    value: transactionDetails.ReferenceInfo.CardHolderName,
  },
  {
    key: 'Card Number',
    value:
      transactionDetails.ReferenceInfo.CardLastFour &&
      `*${transactionDetails.ReferenceInfo.CardLastFour}`,
  },
  {
    key: 'Card Nickname',
    value: transactionDetails.ReferenceInfo.Nickname,
  },
  {
    key: 'Card Type',
    value: transactionDetails.ReferenceInfo.CardType,
  },
];

const _getTopUpDataItems = (transactionDetails: TWalletOperation): DataItem[] => [
  {
    key: 'Transaction type',
    value: getOperationTransactionType(transactionDetails),
  },
  {
    key: 'Top-up type',
    value: transactionDetails.ReferenceType,
  },
  {
    key: 'Card holder',
    value: transactionDetails.ReferenceInfo.CardHolderName,
  },
  {
    key: 'Originating card',
    value: transactionDetails.ReferenceInfo.CardLastFour,
  },
  {
    key: 'Card nickname',
    value: transactionDetails.ReferenceInfo.Nickname,
  },
  {
    key: 'Card type',
    value: transactionDetails.ReferenceInfo.CardType,
  },
];

const OperationDetailsGrid = ({ transactionDetails }: { transactionDetails: TWalletOperation }) => {
  const walletOperationType: EWalletOperationType = getOperationTransactionType(transactionDetails);

  let dataItems: DataItem[] = [];
  switch (walletOperationType) {
    case EWalletOperationType.INVOICE_PAYMENT:
      dataItems = _getInvoicePaymentDataItems(transactionDetails);
      break;
    case EWalletOperationType.TRANSFER_TO_CARD:
      dataItems = _getTransferToCardDataItems(transactionDetails);
      break;
    case EWalletOperationType.TOPUP_BY_BANK:
      dataItems = _getTopUpDataItems(transactionDetails);
      break;
  }

  return (
    <>
      {dataItems.map(dataItem => {
        if (dataItem.value)
          return (
            <div key={dataItem.key} className="flex w-full justify-between">
              <P medium>{dataItem.key}</P>
              <P semibold>{dataItem.value}</P>
            </div>
          );
      })}
    </>
  );
};

export default OperationDetailsGrid;
