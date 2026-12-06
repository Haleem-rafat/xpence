import { ECountryCode } from 'constants/countries';
import { setApiBaseUrl } from 'api';
import { AuthAPI } from 'modules/auth/_api';
import { useAuth } from './useAuth';
import useLocalStorage, { localStorageKeys } from './useLocalstorage';

// This hook gets app config (baseURL & public key) from discovery service.
const useDiscovery = ({
  country,
  enabled = true,
}: {
  country: ECountryCode;
  enabled?: boolean;
}) => {
  const { logout } = useAuth();
  const [, setBaseUrl] = useLocalStorage(localStorageKeys.baseUrl);

  const countryParam = process.env.NODE_ENV === 'production' ? country : undefined;

  const { data: config, refetch: getConfig } = AuthAPI.useGetDiscoveryConfig(countryParam, {
    onSuccess: data => {
      setBaseUrl(data?.uri);
      setApiBaseUrl(data?.uri || '');
    },
    enabled,
  });

  if (process.env.NODE_ENV === 'production' && !country) {
    logout();
  }

  return {
    config,
    getConfig,
  };
};

export default useDiscovery;
