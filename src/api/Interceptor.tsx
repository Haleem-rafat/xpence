import { useEffect } from 'react';
import axios from 'axios';
import type { AxiosError, AxiosResponse } from 'axios';
import { api, authApi } from 'api';
import { useAuth } from 'hooks';
import { getCookie } from 'hooks/useCookie';

export const ApiInterceptor = ({ children }: { children: JSX.Element }) => {
  const { refreshToken, logout } = useAuth();

  const isUnauthorized = (error: AxiosError) => {
    const { response: { status } = {} } = error;
    return status === 401;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const errorHandler = async (error: any) => {
    // eslint-disable-next-line import/no-named-as-default-member
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    const { config: originalRequest, config: { url: endpoint = '' } = {} } = error;

    if (endpoint.includes('/login')) {
      return Promise.reject(error);
    }

    if (endpoint.includes('/refresh')) {
      logout();
      return Promise.reject(error);
    }

    if (isUnauthorized(error)) {
      if (
        !originalRequest._retry &&
        !endpoint.includes('/login') &&
        !endpoint.includes('/refresh')
      ) {
        originalRequest._retry = true;

        await refreshToken();

        const token = getCookie('authToken');
        originalRequest.headers['Authorization'] = `Bearer ${token}`;

        return axios(originalRequest);
      }

      logout();
    }

    return Promise.reject(error);
  };

  const bypassHandler = (response: AxiosResponse) => response;

  useEffect(() => {
    const apiInterceptor = api.interceptors.response.use(bypassHandler, errorHandler);
    const authInterceptor = authApi.interceptors.response.use(bypassHandler, errorHandler);

    return () => {
      api.interceptors.response.eject(apiInterceptor);
      authApi.interceptors.response.eject(authInterceptor);
    };
  }, []);

  return children;
};
