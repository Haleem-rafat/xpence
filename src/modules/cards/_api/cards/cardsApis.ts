import { api, EAPI } from 'api';
import { ICreateCardForm, ICreateCardResult } from 'modules/cards/_store/types/cardsSlice.types';

import {
  TActivateCardRequest,
  TActivateCardResponse,
  TCard,
  TCardLimit,
  TCardsSummary,
  TCardTransactionsData,
  TFreezeCardBody,
  TFreezeCardResponse,
  TSensitiveData,
  TSensitiveDataResponse,
  TTeamCardTransactionsParams,
  TTeamMemberCard,
  TUserCardTransactionsParams,
} from './cards.types';

export const getAllBusinessCards = ({ page = 1, pageSize = 50 } = {}) => {
  return api.get(`${EAPI.CARDS}MyBusiness/cards?page=${page}&pageSize=${pageSize}`);
};

export const getUserCards = () => {
  return api.get<TCard[]>(`${EAPI.CARDS}cards`);
};

export const getTeamMemberCards = (userId: string) => {
  return api.get<TTeamMemberCard[]>(`${EAPI.CARDS}MyBusiness/teamMembers/${userId}/cards`);
};

export const getUserCardLimit = async (cardId: string) => {
  return api.get<TCardLimit>(`${EAPI.CARDS}cards/${cardId}/limits`);
};

export const getTeamMemberCardLimit = async (cardId: string, userId: string) => {
  return api.get<TCardLimit>(
    `${EAPI.CARDS}MyBusiness/teamMembers/${userId}/cards/${cardId}/limits`,
  );
};

export const getUserCardTransactions = async ({
  cardId,
  page,
  pageSize,
}: TUserCardTransactionsParams) => {
  return api.get<TCardTransactionsData>(
    `${EAPI.CARDS}cards/${cardId}/transactions?page=${page}&pageSize=${pageSize}`,
  );
};

export const getTeamMemberCardTransactions = async ({
  cardId,
  userId,
  page,
  pageSize,
}: TTeamCardTransactionsParams) => {
  return api.get<TCardTransactionsData>(
    `${EAPI.CARDS_V2_2}MyBusiness/teamMembers/${userId}/cards/${cardId}/transactions?Page=${page}&PageSize=${pageSize}&WithoutZeroAmount=false`,
  );
};

const getCardType = (cardType: ICreateCardForm['cardType']) => {
  switch (cardType) {
    case 'virtual':
      return 'Virtual';
    case 'physical':
      return 'Plastic';
    default:
      return cardType;
  }
};

export const issueNewCard = async (newCardData: ICreateCardForm) => {
  const body = {
    CardType: getCardType(newCardData.cardType),
    Nickname: newCardData.nickname,
    Password: newCardData.password,
    UsePersonAddress: newCardData.address === '1',
    UserId: newCardData.userId,
  };
  return api.post<Partial<ICreateCardResult>>(`${EAPI.CARDS}cards`, body);
};

export const postFreezeCard = async (freezeCardBody: TFreezeCardBody) => {
  return api.post<TFreezeCardResponse>(
    `${EAPI.CARDS}cards/${freezeCardBody.params.cardId}/freeze`,
    freezeCardBody.body,
  );
};

export const postSensitiveData = async (postSensitiveData: TSensitiveData) => {
  return api.post<TSensitiveDataResponse>(
    `${EAPI.CARDS}cards/${postSensitiveData.params.cardId}/sensitiveData`,
    postSensitiveData.body,
  );
};

export const getCardsSummary = () => {
  return api.get<TCardsSummary>(`${EAPI.CARDS}MyBusiness/Summary`);
};

export const postActivateCard = (activateCardRequest: TActivateCardRequest) => {
  return api.post<TActivateCardResponse>(
    `${EAPI.CARDS}cards/${activateCardRequest.params.cardId}/changePin`,
    activateCardRequest.body,
  );
};

export const listAllMembers = async () => {
  return api.get(`${EAPI.AUTHV2}TeamManagement/GetTeamMemberInfos`);
};
