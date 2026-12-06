import { api, EAPI } from 'api';

import {
  TCardPermissionsState,
  TUpdateCategoryBody,
  TUpdateControlLimitData,
  TUpdateTransactionBody,
} from './cardsControls.types';
const CARD_CONTROL_API = 'cardControl/v2.0/';

export const getCardState = async (cardId: string) => {
  return api.get<TCardPermissionsState>(`${EAPI.CARD_CONTROLS}card/${cardId}/getState`);
};
export const updateCategoryState = async (body: TUpdateCategoryBody) => {
  return api.post<TCardPermissionsState>(
    `${EAPI.CARD_CONTROLS}card/${body.cardId}/updateCategories`,
    body.data,
  );
};
export const updateCardPermissions = async (body: TUpdateTransactionBody) => {
  return api.post<TCardPermissionsState>(
    `${EAPI.CARD_CONTROLS}card/${body.cardId}/updatePermissions`,
    body.data,
  );
};
export const updateCardContolLimit = async (data: TUpdateControlLimitData) => {
  return api.post<TCardPermissionsState>(
    `${EAPI.CARD_CONTROLS}card/${data.headers.cardId}/cardControlLimits/${data.headers.limitType}`,
    data.body,
  );
};
export const updateCardState = async (cardId: string) => {
  return api.post<TCardPermissionsState>(`${EAPI.CARD_CONTROLS}card/${cardId}/setDefaultState`);
};
