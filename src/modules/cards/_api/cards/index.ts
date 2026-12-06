/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, UseMutationOptions, useQuery, UseQueryOptions } from '@tanstack/react-query';
import { useMutationResult } from 'modules/cards/_api/cardControls';
import {
  getAllBusinessCards,
  getCardsSummary,
  getTeamMemberCardLimit,
  getTeamMemberCards,
  getTeamMemberCardTransactions,
  getUserCardLimit,
  getUserCards,
  getUserCardTransactions,
  issueNewCard,
  listAllMembers,
  postActivateCard,
  postFreezeCard,
  postSensitiveData,
} from 'modules/cards/_api/cards/cardsApis';
import { ICreateCardForm } from 'modules/cards/_store/types/cardsSlice.types';

import { TEmployee, TTeamCardTransactionsParams, TUserCardTransactionsParams } from './cards.types';

export type useQueryResult =
  | (Omit<UseQueryOptions<any, unknown, any, string[]>, 'initialData' | 'queryFn' | 'queryKey'> & {
    initialData?: (() => undefined) | undefined;
  })
  | undefined;

export type UseMutationResult = Omit<
  UseMutationOptions<any, unknown, void, unknown>,
  'mutationKey' | 'mutationFn'
>;

export const Cards = {
  useGetAllBusinessCards: (
    pageParams: { page: number; pageSize: number },
    options?: useQueryResult,
  ) => {
    return useQuery(
      ['getAllBusinessCards'],
      async () => {
        const { data } = await getAllBusinessCards(pageParams);
        return data;
      },
      options,
    );
  },
  useGetUserCards: (options?: useQueryResult) => {
    return useQuery(
      ['getUserCards'],
      async () => {
        const { data } = await getUserCards();
        return data;
      },
      options,
    );
  },
  useGetTeamMemberCards: (userId: string, options?: useQueryResult) => {
    return useQuery(
      ['getTeamMemberCards'],
      async () => {
        const { data } = await getTeamMemberCards(userId);
        return data;
      },
      options,
    );
  },
  useGetUserCardsById: (isTeamMember: boolean, userId = '') => {
    return useQuery(['getUserCardById'], async () => {
      const { data } =
        isTeamMember && userId ? await getTeamMemberCards(userId) : await getUserCards();
      return data;
    });
  },
  useGetUserCardLimit: (cardId: string, options?: useQueryResult) => {
    return useQuery(
      ['getUserCardLimit', cardId],
      async () => {
        return await getUserCardLimit(cardId);
      },
      options,
    );
  },
  useGetTeamMemberCardLimit: (cardId: string, userId: string, options?: useQueryResult) => {
    return useQuery(
      ['getTeamMemberCardLimit', userId, cardId],
      async () => {
        return await getTeamMemberCardLimit(cardId, userId);
      },
      options,
    );
  },
  useGetUserCardLimitById: (isTeamMember: boolean, cardId: string, userId = '') => {
    return useQuery(['getUserCardLimitById'], async () => {
      const { data } =
        isTeamMember && userId && cardId
          ? await getTeamMemberCardLimit(cardId, userId)
          : await getUserCardLimit(cardId);
      return data;
    });
  },
  useGetUserCardTransactions: (params: TUserCardTransactionsParams, options?: useQueryResult) => {
    return useQuery(
      ['getUserCardTransactions', JSON.stringify(params)],
      async () => {
        const response = await getUserCardTransactions(params);
        for (const result of response.data.Results) {
          if (result.MerchantName === 'Credit transfer') result.MerchantName = 'Top-up';
          if (result.ExpenseCategory === 'TopUp') result.ExpenseCategory = 'Top-up';
        }
        return response;
      },
      options,
    );
  },
  useGetTeamMemberCardTransactions: (
    params: TTeamCardTransactionsParams,
    options?: useQueryResult,
  ) => {
    return useQuery(
      ['getTeamMemberCardTransactions', JSON.stringify(params)],
      async () => {
        const response = await getTeamMemberCardTransactions(params);
        for (const result of response.data.Results) {
          if (result.MerchantName === 'Credit transfer') result.MerchantName = 'Top-up';
          if (result.ExpenseCategory === 'TopUp') result.ExpenseCategory = 'Top-up';
        }
        return response;
      },
      options,
    );
  },
  useCreateNewCard: (
    options?:
      | Omit<
        UseMutationOptions<any, unknown, ICreateCardForm, unknown>,
        'mutationKey' | 'mutationFn'
      >
      | undefined,
  ) => {
    return useMutation(
      ['createNewCard'],
      async (body: ICreateCardForm) => {
        const { data } = await issueNewCard(body);
        return data;
      },
      options,
    );
  },
  usePostFreezeCard: (options?: useMutationResult) => {
    return useMutation(['postFreezeCard'], postFreezeCard, options);
  },
  usePostSensitiveData: (options?: useMutationResult) => {
    return useMutation(['PostSensitiveData'], postSensitiveData, options);
  },
  usePostActivateCard: (options?: useMutationResult) => {
    return useMutation(['PostActivateCard'], postActivateCard, options);
  },
  useGetCardsSummary: (options?: useQueryResult) => {
    return useQuery(
      ['getCardsSummary'],
      async () => {
        const { data } = await getCardsSummary();
        return data;
      },
      options,
    );
  },
};

export const Members = {
  useListMembers: (options?: useQueryResult) => {
    return useQuery({
      queryKey: ['EmployeeList'],
      queryFn: async (): Promise<TEmployee[]> => {
        const { data } = await listAllMembers();
        return data;
      },
      ...options,
    });
  },
};
