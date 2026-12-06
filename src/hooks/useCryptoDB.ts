import { openDB as _openDB, deleteDB, DBSchema } from 'idb';

interface CryptoDB extends DBSchema {
  'encryption-key-pair': {
    key: string;
    value: CryptoKeyPair;
  };
}

export const useCryptoDB = () => {
  const dbPromise = _openDB<CryptoDB>('xpence-db', 1, {
    upgrade(db) {
      db.createObjectStore('encryption-key-pair');
    },
  });

  const setKeyPair = async (value: CryptoKeyPair) => {
    return (await dbPromise).put('encryption-key-pair', value, 'key-pair');
  };

  const getKeyPair = async () => {
    return (await dbPromise).get('encryption-key-pair', 'key-pair');
  };

  const close = () => {
    deleteDB('xpence-db');
  };

  return { getKeyPair, setKeyPair, close };
};
