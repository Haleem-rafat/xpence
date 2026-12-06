import { useState } from 'react';

export const getCookie = (key: string) => {
  return document.cookie.split('; ').reduce((total, currentCookie) => {
    const item = currentCookie.split('=');
    const storedKey = item[0];
    const storedValue = item[1];
    return key === storedKey ? decodeURIComponent(storedValue) : total;
  }, '');
};

const setCookieItem = (key: string, value: string, expiry: number) => {
  const expiryDate = new Date(0);
  expiryDate.setUTCSeconds(expiry);
  document.cookie = `${key}=${value}; expires=${expiryDate.toUTCString()}; path=/`;
};

const useCookie = (key: string, defaultValue = '') => {
  const currentCookie = getCookie(key) || defaultValue;

  const [cookie, setCookie] = useState(currentCookie);

  const updateCookie = (value: string, expiry: number) => {
    setCookie(value);
    setCookieItem(key, value, expiry);
  };

  const clearCookie = () => {
    setCookie('');
    // 1 in Epoch format is Thu, 01 Jan 1970 00:00:01 GMT
    setCookieItem(key, '', 1);
  };

  return [cookie, updateCookie, clearCookie] as const;
};

export default useCookie;
