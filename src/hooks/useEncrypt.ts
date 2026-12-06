import { JSEncrypt } from 'jsencrypt';
import useDiscovery from './useDiscovery';
import useLocalStorage, { localStorageKeys } from './useLocalstorage';

export const useEncrypt = () => {
  const [country] = useLocalStorage(localStorageKeys.country);
  const { config } = useDiscovery({ country });

  return (text: string) => {
    const publicKey = config?.publicKey?.join('') || '';
    const encrypt = new JSEncrypt();
    encrypt.setPublicKey(publicKey);
    const encryptedText = encrypt.encrypt(text);

    return encryptedText || '';
  };
};
