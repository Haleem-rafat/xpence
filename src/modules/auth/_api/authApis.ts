import { ECountryCode } from 'constants/countries';
import { authApi, discoveryApi, EAPI } from 'api';
import {
  ILoginRequest,
  ILoginResponse,
  IOtpRequest,
  IOtpResponse,
  IRefreshTokenRequest,
  IRefreshTokenResponse,
  IDiscoveryResponse,
} from './auth.types';

export const requestOtp = (body: IOtpRequest) => {
  return authApi.post<IOtpResponse>(`${EAPI.AUTHV3}web/request-otp`, body);
};

export const login = (body: ILoginRequest) => {
  return authApi.post<ILoginResponse>(`${EAPI.AUTHV3}web/login`, body, {
    headers: {
      Authorization: `Bearer ${body.LoginToken}`,
    },
  });
};

export const refreshToken = ({
  SelectedBusinessId,
  RefreshToken,
  signal,
}: IRefreshTokenRequest) => {
  return authApi.post<IRefreshTokenResponse>(
    `${EAPI.AUTHV3}web/refresh`,
    { SelectedBusinessId },
    {
      headers: {
        Authorization: `Bearer ${RefreshToken}`,
      },
      signal,
    },
  );
};

export const getDiscoveryConfig = (country?: ECountryCode) => {
  return discoveryApi.get<IDiscoveryResponse>('Discovery/v1/discovery', {
    params: {
      version: process.env.REACT_APP_DISCOVERY_VERSION,
      country,
    },
  });
};
