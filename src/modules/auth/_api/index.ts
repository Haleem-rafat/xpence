/* eslint-disable @typescript-eslint/no-explicit-any */
import { ECountryCode } from 'constants/countries';
import { useMutation, UseMutationOptions, useQuery, UseQueryOptions } from '@tanstack/react-query';
import {
  ILoginRequest,
  ILoginResponse,
  IOtpRequest,
  IOtpResponse,
  IRefreshTokenRequest,
  IRefreshTokenResponse,
  IDiscoveryResponse,
} from './auth.types';
import { requestOtp, login, refreshToken, getDiscoveryConfig } from './authApis';

export const AuthAPI = {
  useRequestOtp: (
    options?: Omit<
      UseMutationOptions<IOtpResponse, any, IOtpRequest, any>,
      'mutationKey' | 'mutationFn'
    >,
  ) => {
    return useMutation(
      ['request-otp'],
      async (body: IOtpRequest) => (await requestOtp(body)).data,
      options,
    );
  },
  useLogin: (
    options?: Omit<
      UseMutationOptions<ILoginResponse, any, ILoginRequest, any>,
      'mutationKey' | 'mutationFn'
    >,
  ) => {
    return useMutation(['login'], async (body: ILoginRequest) => (await login(body)).data, options);
  },
  useRefreshToken: (
    options?: Omit<
      UseMutationOptions<IRefreshTokenResponse, any, IRefreshTokenRequest, any>,
      'mutationKey' | 'mutationFn'
    >,
  ) => {
    return useMutation(
      ['refresh-token'],
      async (body: IRefreshTokenRequest) => (await refreshToken(body)).data,
      options,
    );
  },
  useGetDiscoveryConfig: (
    country?: ECountryCode,
    options?:
      | (Omit<
          UseQueryOptions<any, any, IDiscoveryResponse, string[]>,
          'initialData' | 'queryFn' | 'queryKey'
        > & {
          initialData?: (() => undefined) | undefined;
        })
      | undefined,
  ) => {
    return useQuery(
      ['getDiscoveryConfig'],
      async () => (await getDiscoveryConfig(country)).data,
      options,
    );
  },
};
