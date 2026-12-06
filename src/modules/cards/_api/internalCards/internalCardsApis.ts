import { api } from 'api';
const INTERNAL_CARDS_API = 'Cards/v2.0/internal/';

export const getAllTeamMemberCards = (businessGuid: string) => {
  return api.get(`${INTERNAL_CARDS_API}business/${businessGuid}`);
};

export const getInternalCardInfo = (cardId: string) => {
  return api.get(`${INTERNAL_CARDS_API}cards/${cardId}`);
};

export const checkCardLimits = () => {
  return api.post(`${INTERNAL_CARDS_API}CheckCardLimits`);
};

export const topupMoneyFromAccountToCard = (cardId: string) => {
  return api.post(`${INTERNAL_CARDS_API}cards/${cardId}/TopUpFromWallet`);
};
