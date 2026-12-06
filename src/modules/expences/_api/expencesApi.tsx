import { Value } from '@radix-ui/react-select';
import { api, EAPI } from 'api';
import {
  ETransactionType,
  IFilteredTransactionsFilter,
  IFilterValues,
  ITopUpRequest,
  TTransactionOpenedInfo,
} from 'modules/expences/_store/expencesSlice.types';

import {
  TApproveTopUpByCardRequest,
  TApproveTopUpByWalletRequest,
  TCardFilteredTransactionCountResponse,
  TCompanyCardTransactionResponse,
  TTransactionDetailsResponse,
} from './expences.types';

const constructTransactionQuery = (filterValues: IFilterValues, isFiltering: boolean) => {
  const query: { param: string; value: string | number | boolean | undefined }[] = [
    {
      param: 'page',
      value: filterValues.page,
    },
    {
      param: 'pageSize',
      value: filterValues.pageSize,
    },
  ];
  if (filterValues.transactionType)
    query.push({
      param: 'TransactionType',
      value: filterValues.transactionType,
    });
  if (filterValues.datePeriod?.from)
    query.push({
      param: 'FromDate',
      value: filterValues.datePeriod?.from,
    });
  if (filterValues.datePeriod?.to)
    query.push({
      param: 'ToDate',
      value: filterValues.datePeriod?.to,
    });
  if (isFiltering) {
    query.push({
      param: 'Statuses',
      value: 'Settled',
    });
    query.push({
      param: 'WithoutZeroAmount',
      value: true,
    });
  } else {
    query.push({
      param: 'WithoutZeroAmount',
      value: false,
    });
  }
  return query
    .map(entry => {
      return `${entry.param}=${entry.value}`;
    })
    .join('&');
};

export const getAllCompanyTransactions = (filterValues: IFilterValues) => {
  const isFiltering = Boolean(
    (filterValues.transactionType && filterValues.transactionType !== ETransactionType.ALL) ||
      filterValues.dateRange ||
      filterValues.datePeriod?.from ||
      filterValues.datePeriod?.to,
  );
  const query = constructTransactionQuery(filterValues, isFiltering);
  return api.post<TCompanyCardTransactionResponse>(
    `${EAPI.CARDS_V2_2}MyBusiness/cardTransactions${query ? `?${query}` : ''}`,
  );
};

export const getTransactionsReport = (filterValues: IFilterValues) => {
  const params = {
    ...new URLSearchParams(),
    period: filterValues.datePeriod?.from && filterValues.datePeriod?.to ? 'SpecificDates' : 'All',
    utcDateFrom: filterValues.datePeriod?.from || '',
    utcDateTo: filterValues.datePeriod?.to || '',
    format: 'CsvFile',
  };
  return api.get(`${EAPI.CARDS}MyBusiness/transactions-report?`, { params });
};

export const getFilteredTransactions = (filters: IFilteredTransactionsFilter) => {
  return api.post<TCompanyCardTransactionResponse>(
    `${EAPI.CARDS}MyBusiness/filteredTransactions`,
    filters,
  );
};

export const getFilteredTransactionsCount = () => {
  return api.get<TCardFilteredTransactionCountResponse>(
    `${EAPI.CARDS}MyBusiness/filteredTransactionsCount`,
  );
};

export const getTransactionDetails = (IDs: TTransactionOpenedInfo) => {
  return api.get<TTransactionDetailsResponse>(
    `${EAPI.CARDS}MyBusiness/teamMembers/${IDs.userId}/cards/${IDs.cardId}/transactions/${IDs.transactionId}`,
  );
};

export const postUpdateNote = (tranInfo: TTransactionOpenedInfo) => {
  return api.post<TTransactionDetailsResponse>(
    `${EAPI.CARDS}cards/${tranInfo.cardId}/transactions/${tranInfo.transactionId}/note`,
    { Note: tranInfo.note, UserId: tranInfo.userId },
  );
};

export const postUpdateTag = (tranInfo: TTransactionOpenedInfo) => {
  return api.post<TTransactionDetailsResponse>(
    `${EAPI.CARDS}cards/${tranInfo.cardId}/transactions/${tranInfo.transactionId}/tag`,
    { Tag: tranInfo.tag, UserId: tranInfo.userId },
  );
};

export const getAttachmentFile = (attachmentId: string, tranInfo: TTransactionOpenedInfo) => {
  return api.get(
    `${EAPI.CARDS}cards/${tranInfo.cardId}/transactions/
	${tranInfo.transactionId}/attachments/${attachmentId}`,
    { responseType: 'blob' },
  );
};

export const postUploadFile = (uploadFileDto: { file: File; tranInfo: TTransactionOpenedInfo }) => {
  const formData = new FormData();
  formData.append('file', uploadFileDto.file);
  return api.post(
    `${EAPI.CARDS}MyBusiness/teamMembers/${uploadFileDto.tranInfo.userId}/
		cards/${uploadFileDto.tranInfo.cardId}/transactions/
		${uploadFileDto.tranInfo.transactionId}/attachments`,
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } },
  );
};

export const deleteReceipt = async (fileId: string, tranInfo: TTransactionOpenedInfo) => {
  return api.delete(`${EAPI.CARDS}MyBusiness/teamMembers/${tranInfo.userId}/
		cards/${tranInfo.cardId}/transactions/
		${tranInfo.transactionId}/attachments/${fileId}`);
};
export const getTopUpRequests = () => {
  return api.get<ITopUpRequest[]>(`${EAPI.CARDS}MyBusiness/topUpRequests`);
};

export const getTopUpRequestById = (requestId: string) => {
  return api.get<ITopUpRequest>(`${EAPI.CARDS}MyBusiness/topUpRequests/${requestId}`);
};

export const rejectTopUpRequest = ({
  requestId,
  reason,
}: {
  requestId: string;
  reason: string;
}) => {
  return api.post<ITopUpRequest>(`${EAPI.CARDS}TopUpRequests/${requestId}/Reject`, {
    Reason: reason,
  });
};

export const approveTopUpRequestByCard = (params: TApproveTopUpByCardRequest) => {
  return api.post<ITopUpRequest>(
    `${EAPI.CARDS}TopUpRequests/${params.RequestId}/ApproveByInternalCard`,
    { ...params },
  );
};

export const approveTopUpRequestByWallet = (params: TApproveTopUpByWalletRequest) => {
  return api.post<ITopUpRequest>(
    `${EAPI.CARDS}TopUpRequests/${params.RequestId}/ApproveByAccountWallet`,
    { ...params },
  );
};
