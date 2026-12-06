/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, UseMutationOptions, useQuery, UseQueryOptions } from '@tanstack/react-query';
import {
  TTransferMoneyFromWalletRequest,
  TWalletOperationsParams,
  TWalletsWithPagination,
} from './accounts.types';
import {
  getAccountWallets,
  getWalletOperations,
  getWalletOperationById,
  transferMoneyFromWallet,
} from './accountsApi';

export type useQueryResult =
  | (Omit<
      UseQueryOptions<any, TWalletsWithPagination, any, string[]>,
      'initialData' | 'queryFn' | 'queryKey'
    > & { initialData?: (() => undefined) | undefined })
  | undefined;

export type UseMutationResult = Omit<
  UseMutationOptions<any, unknown, void, unknown>,
  'mutationKey' | 'mutationFn'
>;

export const AccountAPI = {
  useGetWallets: (options?: useQueryResult) => {
    return useQuery(['getAccountWallet'], async () => (await getAccountWallets()).data, options);
  },
  useGetWalletOperations: (params: TWalletOperationsParams, options?: useQueryResult) => {
    return useQuery(
      ['getWalletOperations'],
      async () => (await getWalletOperations(params)).data,
      options,
    );
  },
  useGetWalletOperationById: (operationId: string, options?: useQueryResult) => {
    return useQuery(
      ['getWalletOperationById', operationId],
      async () => (await getWalletOperationById(operationId)).data,
      options,
    );
  },
  useTransferMoneyFromWallet: (
    request: TTransferMoneyFromWalletRequest,
    options?: UseMutationResult,
  ) => {
    return useMutation(
      ['topupMoneyFromAccountToCard'],
      async () => {
        const { data } = await transferMoneyFromWallet(request);
        return data;
      },
      options,
    );
  },
};
