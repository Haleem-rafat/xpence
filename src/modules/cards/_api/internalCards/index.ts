import { useMutation, useQuery } from '@tanstack/react-query';
import {
  checkCardLimits,
  getAllTeamMemberCards,
  getInternalCardInfo,
  topupMoneyFromAccountToCard,
} from 'modules/cards/_api/internalCards/internalCardsApis';

export const InternalCards = {
  useGetAllTeamMemberCards: () => {
    return useQuery(['getAllTeamMemberCards'], async () => {
      const { data } = await getAllTeamMemberCards('businessGuid');
      return data;
    });
  },
  useGetInternalCardInfo: (cardId: string) => {
    return useQuery(['getInternalCardInfo', cardId], async () => {
      const { data } = await getInternalCardInfo(cardId);
      return data;
    });
  },
  useCheckCardLimits: () => {
    return useMutation(['checkCardLimits'], async () => {
      const { data } = await checkCardLimits();
      return data;
    });
  },
  useTopupMoneyFromAccountToCard: (cardId: string) => {
    return useMutation(['topupMoneyFromAccountToCard'], async () => {
      const { data } = await topupMoneyFromAccountToCard(cardId);
      return data;
    });
  },
};
