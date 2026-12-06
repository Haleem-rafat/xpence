/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, UseMutationOptions, UseQueryOptions } from '@tanstack/react-query';

import { TTransferFromCardToCardRequest } from './topUpFromCard.types';
import { transferFromCardToCard } from './topUpFromCardApis';

export type useQueryResult =
  | (Omit<UseQueryOptions<any, unknown, any, string[]>, 'initialData' | 'queryFn' | 'queryKey'> & {
      initialData?: (() => undefined) | undefined;
    })
  | undefined;

export type UseMutationResult = Omit<
  UseMutationOptions<any, unknown, void, unknown>,
  'mutationKey' | 'mutationFn'
>;

export const TopUpFromCardAPI = {
  useTransferFromCardToCard: (
    request: TTransferFromCardToCardRequest,
    options?: UseMutationResult,
  ) => {
    return useMutation(
      ['transferFromCardToCard'],
      async () => {
        const { data } = await transferFromCardToCard(request);
        return data;
      },
      options,
    );
  },
};
