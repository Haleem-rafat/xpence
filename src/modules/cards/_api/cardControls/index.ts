import { useQuery, useMutation, UseMutationOptions } from '@tanstack/react-query';
import { useQueryResult } from 'modules/cards/_api/cards';

import {
  getCardState,
  updateCardContolLimit,
  updateCardState,
  updateCategoryState,
  updateCardPermissions,
} from './cardControlsApi';

export type useMutationResult = Omit<
  UseMutationOptions<any, unknown, any, string[]>,
  'mutationKey' | 'mutationFn'
>;

export const CardControl = {
  useGetCardState: (cardId: string, options?: useQueryResult) => {
    return useQuery(
      ['getCardState', cardId],
      async () => {
        const { data } = await getCardState(cardId);
        return data;
      },
      options,
    );
  },
  useUpdateCategoryState: (options?: useMutationResult) => {
    return useMutation(['updateCategoryState'], updateCategoryState, options);
  },
  useUpdateCardPermission: (options?: useMutationResult) => {
    return useMutation(['updateCardPermissions'], updateCardPermissions, options);
  },
  useUpdateCardControlLimit: (options?: useMutationResult) => {
    return useMutation(['updateCardControlLimit'], updateCardContolLimit, options);
  },
  useUpdateCardState: (options?: useMutationResult) => {
    return useMutation(['updateCardState'], updateCardState, options);
  },
};
