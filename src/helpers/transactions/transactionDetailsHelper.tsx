import { splitOnCapital } from 'utils/stringUtils';
import {
  EOperationType,
  ETransactionRegion,
  TTransactionDetailsResponse,
} from 'modules/expences/_api/expences.types';
import { ETransactionStatus } from 'modules/cards/_api/cards/cards.types';

const attributesForForeign = (transactionDetails: TTransactionDetailsResponse) => {
  return [
    {
      title: 'Reference number',
      value: transactionDetails.TransferReference || '****',
    },
    {
      title: 'Amount in transaction currency',
      value:
        transactionDetails.ForeighCurrencyAmount + ' ' + transactionDetails.ForeignCurrencyCode,
    },
    {
      title: 'Country',
      value: transactionDetails.MerchantCountry || 'Unknown',
    },
    {
      title: 'Transaction fee',
      value:
        transactionDetails.TransactionFee + ' ' + transactionDetails.TransactionFeeForeignCurrency,
    },
    {
      title: 'Transaction amount without fees',
      value: transactionDetails.BaseAmount + ' ' + transactionDetails.CurrencyCode,
    },
  ];
};

const attributesForRefund = (transactionDetails: TTransactionDetailsResponse) => {
  return [
    {
      title: 'Reference number',
      value: transactionDetails.TransferReference || '****',
    },
    {
      title: 'Transaction type',
      value: transactionDetails.OperationType,
    },
    {
      title: 'Country',
      value: transactionDetails.MerchantCountry || 'Unknown',
    },
    {
      title: 'Refunded amount',
      value: transactionDetails.RefundAmount + ' ' + transactionDetails.CurrencyCode,
    },
  ];
};

const attributesForLocal = (transactionDetails: TTransactionDetailsResponse) => {
  return [
    {
      title: 'Reference number',
      value: transactionDetails.TransferReference || '****',
    },
    {
      title: 'Country',
      value: transactionDetails.MerchantCountry || 'Unknown',
    },
  ];
};

const attributesForDeclined = (transactionDetails: TTransactionDetailsResponse) => {
  return [
    {
      title: 'Transaction type',
      value: transactionDetails.OperationType,
    },
    {
      title: 'Failure code',
      value: transactionDetails.ReasonCode,
    },
    {
      title: 'Country',
      value: transactionDetails.MerchantCountry || 'Unknown',
    },
  ];
};

const attributesForTopUp = (transactionDetails: TTransactionDetailsResponse) => {
  return [
    {
      title: 'Transaction type',
      value: transactionDetails.OperationType,
    },
  ];
};

const attributesForForeignAtm = (transactionDetails: TTransactionDetailsResponse) => {
  return [
    {
      title: 'Reference number',
      value: transactionDetails.TransferReference || '****',
    },
    {
      title: 'Transaction type',
      value: transactionDetails.OperationType,
    },
    {
      title: 'Amount in transaction currency',
      value:
        transactionDetails.ForeighCurrencyAmount + ' ' + transactionDetails.ForeignCurrencyCode,
    },
    {
      title: 'Country',
      value: transactionDetails.MerchantCountry || 'Unknown',
    },
    {
      title: 'Transaction fee',
      value:
        transactionDetails.TransactionFee + ' ' + transactionDetails.TransactionFeeForeignCurrency,
    },
    {
      title: 'Transaction amount without fees',
      value: transactionDetails.BaseAmount + ' ' + transactionDetails.CurrencyCode,
    },
  ];
};

export function attributesGridByTransaction(tranInfo: TTransactionDetailsResponse) {
  if (
    tranInfo.TransactionRegion === ETransactionRegion.FOREIGN &&
    tranInfo.OperationType === EOperationType.ATM
  )
    return attributesForForeignAtm(tranInfo);

  if (tranInfo.TransactionRegion === ETransactionRegion.FOREIGN)
    return attributesForForeign(tranInfo);

  if (tranInfo.OperationType === EOperationType.REFUND) return attributesForRefund(tranInfo);

  if (tranInfo.Status === ETransactionStatus.DECLINED) return attributesForDeclined(tranInfo);

  if (tranInfo.OperationType === EOperationType.TOP_UP) return attributesForTopUp(tranInfo);

  return attributesForLocal(tranInfo);
}

export function transactionDetailsDataItems(transactionDetails: TTransactionDetailsResponse) {
  return [
    {
      title: 'Transaction Category',
      value:
        transactionDetails.ExpenseCategory && splitOnCapital(transactionDetails.ExpenseCategory),
    },
    {
      title: 'Transaction Type',
      value: transactionDetails.OperationType && splitOnCapital(transactionDetails.OperationType),
    },
    {
      title: 'Card Holder',
      value:
        transactionDetails.CardholderFirstName &&
        `${transactionDetails.CardholderFirstName} ${transactionDetails.CardholderLastName}`,
    },
    {
      title: 'Card Number',
      value: transactionDetails.CardNumber && `*${transactionDetails.CardNumber}`,
    },
    {
      title: 'Refund Amount',
      value:
        transactionDetails.RefundAmount &&
        `${transactionDetails.RefundAmount} ${transactionDetails.CurrencyCode}`.replace('-', ''),
    },
    {
      title: 'Amount in transaction currency',
      value:
        transactionDetails.ForeighCurrencyAmount &&
        `${transactionDetails.ForeighCurrencyAmount} ${transactionDetails.ForeignCurrencyCode}`.replace(
          '-',
          '',
        ),
    },
    {
      title: 'FX Fees',
      value:
        transactionDetails.TransactionMarkup &&
        `${transactionDetails.TransactionMarkup} ${transactionDetails.CurrencyCode}`.replace(
          '-',
          '',
        ),
    },
    {
      title: 'Transaction fee',
      value:
        transactionDetails.TransactionFee &&
        `${transactionDetails.TransactionFee} ${transactionDetails.CurrencyCode}`.replace('-', ''),
    },
    {
      title: 'Transaction amount without fees',
      value:
        transactionDetails.TransactionFee &&
        `${transactionDetails.BaseAmount} ${transactionDetails.CurrencyCode}`.replace('-', ''),
    },
    {
      title: 'Country',
      value: transactionDetails.MerchantCountry,
    },
  ];
}
