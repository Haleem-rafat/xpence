import axios from 'axios';
import { getCookie } from 'hooks/useCookie';
import { localStorageKeys } from 'hooks/useLocalstorage';
import { installMocks } from 'mocks/adapter';
import { routes as mockRoutes } from 'mocks/api';

/* API SUB-BASE URLS' */
/* all endpints should end with "/" */
export enum EAPI {
  AUTHV1 = 'Auth/v1.0/',
  AUTHV2 = 'Auth/v2.0/',
  AUTHV3 = 'Auth/v3.0/',
  ACCOUNT_WALLETS = 'Account.Wallets/v2.0/',
  CARD_CONTROLS = 'cardControl/v2.0/',
  CARDS = 'cards/v2.0/',
  CARDS_V2_2 = 'cards/v2.2/',
}

export const api = axios.create({
  baseURL: '/',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authApi = axios.create({
  baseURL: '/',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const discoveryApi = axios.create({
  baseURL: process.env.REACT_APP_DISCOVERY_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// With mocks on (the default), every request is answered from src/mocks.
// The interceptor retries with the global axios instance, so it gets the
// adapter too.
installMocks([api, authApi, discoveryApi, axios], mockRoutes);

// Base URL
export const setApiBaseUrl = (url: string) => {
  api.defaults.baseURL = url + 'api/';
  authApi.defaults.baseURL = url + 'api/';
};

const storedBaseUrl = localStorage.getItem(localStorageKeys.baseUrl);

if (storedBaseUrl) {
  setApiBaseUrl(JSON.parse(storedBaseUrl));
}

// Authorization Token
export const setApiToken = (token: string) => {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

const storedAuthToken = getCookie('authToken');

if (storedAuthToken) {
  setApiToken(storedAuthToken);
}
