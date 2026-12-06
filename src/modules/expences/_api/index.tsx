import { useMutation, useQuery } from '@tanstack/react-query';
import { UseMutationResult, useQueryResult } from 'modules/cards/_api/cards';
import {
  IFilteredTransactionsFilter,
  IFilterValues,
  TTransactionOpenedInfo,
} from 'modules/expences/_store/expencesSlice.types';
import {
  UseStringMutationOptions,
  TApproveTopUpByCardRequest,
  TApproveTopUpByWalletRequest,
  UploadReceiptMutationOptions,
  EOperationType,
} from 'modules/expences/_api/expences.types';

import {
  getAllCompanyTransactions,
  getFilteredTransactionsCount,
  getTransactionDetails,
  postUpdateNote,
  getAttachmentFile,
  postUploadFile,
  deleteReceipt,
  getTopUpRequests,
  getTopUpRequestById,
  rejectTopUpRequest,
  approveTopUpRequestByCard,
  approveTopUpRequestByWallet,
  getTransactionsReport,
  getFilteredTransactions,
  postUpdateTag,
} from './expencesApi';

export const Expenses = {
  useGetAllCompanyTransactions: (filterValues: IFilterValues, options?: useQueryResult) => {
    return useQuery(
      ['getAllCompanyTransactions', JSON.stringify(filterValues)],
      async () => {
        const { data } = await getAllCompanyTransactions(filterValues);

        // TODO: Resolve this workaround with the backend team, this is made
        // following the request of Radu.
        for (const result of data.Results) {
          if (result.MerchantName === 'Credit transfer') result.MerchantName = 'Top-up';
          if (result.ExpenseCategory === 'TopUp') result.ExpenseCategory = 'Top-up';
        }

        return data;
      },
      options,
    );
  },
  useGetTransactionReport: (filterValues?: IFilterValues, options?: UseMutationResult) => {
    return useMutation(
      ['getTransactionReport', filterValues],
      async () => {
        const { data } = await getTransactionsReport(filterValues || {});
        return data;
      },
      options,
    );
  },
  useGetFilteredTransactions: (filters: IFilteredTransactionsFilter, options?: useQueryResult) => {
    return useQuery(
      ['getFilteredTransactions', JSON.stringify(filters)],
      async () => {
        const { data } = await getFilteredTransactions(filters);

        // TODO: Resolve this workaround with the backend team, this is made
        // following the request of Radu.
        for (const result of data.Results) {
          if (result.MerchantName === 'Credit transfer') result.MerchantName = 'Top-up';
          if (result.ExpenseCategory === 'TopUp') result.ExpenseCategory = 'Top-up';
        }

        return data;
      },
      options,
    );
  },
  useGetFilteredTransactionsCount: (options?: useQueryResult) => {
    return useQuery(
      ['getFilteredTransactionsCount'],
      async () => {
        const { data } = await getFilteredTransactionsCount();
        return data;
      },
      options,
    );
  },
  useGetTransactionDetails: (tranInfo: TTransactionOpenedInfo, options?: UseMutationResult) => {
    return useMutation(
      ['transactionDetails'],
      async () => {
        const { data } = await getTransactionDetails(tranInfo);

        // TODO: Resolve this workaround with the backend team, this is made
        // following the request of Radu.
        if (data.MerchantName === 'Credit transfer ') data.MerchantName = 'Top-up';
        if (data.OperationType === 'Internet') data.OperationType = EOperationType.ONLINE;
        if (data.ExpenseCategory === 'TopUp') data.ExpenseCategory = 'Top-up';

        data.AttachmentsFiles = [];
        for (const attachment of data.Attachments) {
          data.AttachmentsFiles.push({
            mimeType: attachment.MimeType,
            fileId: attachment.Id,
            thumbnail: attachment.Thumbnail,
          });
        }
        return data;
      },
      options,
    );
  },
  useGetAttacchmentFile: (tranInfo: TTransactionOpenedInfo, options?: UseStringMutationOptions) => {
    return useMutation(
      ['getAttachment'],
      async (attachmentId: string) => {
        const { data: downloadImage } = await getAttachmentFile(attachmentId, tranInfo);
        return URL.createObjectURL(downloadImage);
      },
      options,
    );
  },
  usePostUpdateNote: (tranInfo: TTransactionOpenedInfo, options?: UseMutationResult) => {
    return useMutation(
      ['updateNote'],
      async () => {
        const { data } = await postUpdateNote(tranInfo);
        return data;
      },
      options,
    );
  },
  usePostUpdateTag: (tranInfo: TTransactionOpenedInfo, options?: UseMutationResult) => {
    return useMutation(
      ['updateTag'],
      async () => {
        const { data } = await postUpdateTag(tranInfo);
        return data;
      },
      options,
    );
  },
  usePostUploadFile: (options?: UploadReceiptMutationOptions) => {
    return useMutation(
      ['uploadFile'],
      async (uploadFileDto: { file: File; tranInfo: TTransactionOpenedInfo }) => {
        const { data } = await postUploadFile(uploadFileDto);
        return data;
      },
      options,
    );
  },
  useDeleteReceipt: (tranInfo: TTransactionOpenedInfo, options?: UseStringMutationOptions) => {
    return useMutation(
      ['deleteReceipt'],
      async (fileId: string) => {
        const { data } = await deleteReceipt(fileId, tranInfo);
        return data;
      },
      options,
    );
  },
  useGetTopUpRequests: (options?: useQueryResult) => {
    return useQuery(
      ['getTopUpRequests'],
      async () => {
        const data = await getTopUpRequests();
        return data;
      },
      options,
    );
  },
  useGetTopUpRequestById: (id: string, options?: useQueryResult) => {
    return useQuery(
      ['getTopUpRequestById', id],
      async () => {
        const { data } = await getTopUpRequestById(id);
        return data;
      },
      options,
    );
  },
  useRejectTopUpRequest: (
    params: { requestId: string; reason: string },
    options?: UseMutationResult,
  ) => {
    return useMutation(
      ['rejectTopUpRequest'],
      async () => {
        const { data } = await rejectTopUpRequest(params);
        return data;
      },
      options,
    );
  },
  useApproveTopUpRequestByCard: (
    params: TApproveTopUpByCardRequest,
    options?: UseMutationResult,
  ) => {
    return useMutation(
      ['approveTopUpRequestByCard'],
      async () => {
        const { data } = await approveTopUpRequestByCard(params);
        return data;
      },
      options,
    );
  },
  useApproveTopUpRequestByWallet: (
    params: TApproveTopUpByWalletRequest,
    options?: UseMutationResult,
  ) => {
    return useMutation(
      ['approveTopUpRequestByWallet'],
      async () => {
        const { data } = await approveTopUpRequestByWallet(params);
        return data;
      },
      options,
    );
  },
};
