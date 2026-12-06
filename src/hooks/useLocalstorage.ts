import { useState } from 'react';

export const localStorageKeys = {
  country: 'country',
  baseUrl: 'api-base-url',
  userId: 'userId',
  features: 'user-features',
  businessFeatures: 'business-features',
};

const useLocalStorage = (keyName: string, defaultValue?: object | string | null) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const value = window.localStorage.getItem(keyName);

      if (value) {
        return JSON.parse(value);
      } else if (defaultValue !== undefined) {
        window.localStorage.setItem(keyName, JSON.stringify(defaultValue));
        return defaultValue;
      }
    } catch (err) {
      return defaultValue;
    }
  });

  const setValue = (newValue: object | string | null) => {
    try {
      window.localStorage.setItem(keyName, JSON.stringify(newValue));
    } catch (err) {
      return;
    }

    setStoredValue(newValue);
  };

  const removeValue = () => {
    try {
      window.localStorage.removeItem(keyName);
    } catch (err) {
      return;
    }

    setStoredValue('');
  };

  return [storedValue, setValue, removeValue] as const;
};

export default useLocalStorage;
