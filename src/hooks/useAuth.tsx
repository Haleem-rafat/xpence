import { setApiToken } from 'api';
import axios from 'axios';
import { ErrorSnackbar } from 'components/snackBar';
import { setBusinessFeatures, setFeatures } from 'modules/app/_store/appSlice';
import { AuthAPI } from 'modules/auth/_api';
import { createContext, useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ERole } from 'shared/types';
import useCookie, { getCookie } from './useCookie';
import { useCryptoDB } from './useCryptoDB';
import useLocalStorage, { localStorageKeys } from './useLocalstorage';
import { useAppDispatch } from './useStore';

interface ISetAuthTokens {
  token: string;
  tokenExpiry: number;
  refreshToken: string;
  refreshTokenExpiry: number;
  redirect?: boolean;
}

interface IAuthCtx {
  authToken: string;
  authRefreshToken: string;
  setAuthTokens: (tokens: ISetAuthTokens) => Promise<void>;
  refreshToken: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<IAuthCtx>({} as IAuthCtx);

export const AuthProvider = ({ children }: { children: JSX.Element }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const CryptoDB = useCryptoDB();

  const [, , clearBaseUrl] = useLocalStorage(localStorageKeys.baseUrl);
  const [, , clearUserId] = useLocalStorage(localStorageKeys.userId);
  const [, setUserFeatures, clearUserFeatures] = useLocalStorage(localStorageKeys.features, []);
  const [, setLocalBusinessFeatures, clearBusinessFeatures] = useLocalStorage(
    localStorageKeys.businessFeatures,
    [],
  );

  const [authToken, setAuthToken, clearAuthToken] = useCookie('authToken', '');
  const [authRefreshToken, setRefreshToken, clearRefreshToken] = useCookie('refreshToken', '');

  let refreshTokenController = new AbortController();

  const { mutate: apiRefreshToken } = AuthAPI.useRefreshToken({
    onSuccess: tokenResponse => {
      if (tokenResponse.UserInfo.RoleInBusiness !== ERole.EMPLOYEE) {
        setAuthToken(tokenResponse.AccessToken, tokenResponse.AccessTokenExpiration);
        setApiToken(tokenResponse.AccessToken);

        setUserFeatures(tokenResponse.UserInfo.Features);
        setLocalBusinessFeatures(tokenResponse.UserInfo.BusinessAllowances);

        dispatch(setFeatures(tokenResponse.UserInfo.Features));
        dispatch(setBusinessFeatures(tokenResponse.UserInfo.BusinessAllowances));
      } else {
        logout();
      }
    },
    onError: error => {
      if (!axios.isCancel(error)) {
        ErrorSnackbar('Session Expired!');
        logout();
      }
    },
  });

  // call this function when you want to authenticate the user
  const setAuthTokens = async ({
    token,
    tokenExpiry,
    refreshToken,
    refreshTokenExpiry,
    redirect = true,
  }: ISetAuthTokens) => {
    setAuthToken(token, tokenExpiry);
    setRefreshToken(refreshToken, refreshTokenExpiry);
    setApiToken(token);
    if (redirect) navigate('/account');
  };

  // call this function to sign out logged in user
  const refreshToken = async () => {
    refreshTokenController.abort();
    refreshTokenController = new AbortController();

    await apiRefreshToken({
      SelectedBusinessId: '',
      RefreshToken: getCookie('refreshToken'),
      signal: refreshTokenController.signal,
    });
  };

  // call this function to sign out logged in user
  const logout = () => {
    clearAuthToken();
    clearRefreshToken();
    clearBaseUrl();
    clearUserId();
    clearUserFeatures();
    clearBusinessFeatures();
    setApiToken('');
    CryptoDB.close();

    navigate('/login', { replace: true });
  };

  const value = useMemo(
    () => ({
      authToken,
      authRefreshToken,
      setAuthTokens,
      refreshToken,
      logout,
    }),
    [authToken, authRefreshToken],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
