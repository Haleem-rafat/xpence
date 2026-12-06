import { useCryptoDB } from './useCryptoDB';

export const useCrypto = () => {
  const CryptoDB = useCryptoDB();

  const generateKeyPair = async () => {
    const keyPair = await window.crypto.subtle
      .generateKey(
        {
          name: 'RSA-OAEP',
          // Consider using a 4096-bit key for systems that require long-term security
          modulusLength: 2048,
          publicExponent: new Uint8Array([1, 0, 1]),
          hash: 'SHA-256',
        },
        false,
        ['encrypt', 'decrypt'],
      )
      .then(async keys => {
        CryptoDB.setKeyPair(keys);

        return keys;
      });

    return keyPair;
  };

  const getTextEncoding = (text: string) => {
    const enc = new TextEncoder();
    return enc.encode(text);
  };

  const arrayBufferToBase64 = (buffer: ArrayBuffer) => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  };

  const encrypt = async (text: string, key: CryptoKey) => {
    const encoded = getTextEncoding(text);
    const ciphertext = await window.crypto.subtle.encrypt(
      {
        name: 'RSA-OAEP',
      },
      key,
      encoded,
    );

    return ciphertext;
  };

  const decrypt = async (ciphertext: ArrayBuffer, key: CryptoKey) => {
    const decrypted = await window.crypto.subtle.decrypt(
      {
        name: 'RSA-OAEP',
      },
      key,
      ciphertext,
    );

    const dec = new TextDecoder();
    const decodedText = dec.decode(decrypted);

    return decodedText;
  };

  const exportCryptoKey = async (key: CryptoKey | undefined) => {
    if (key) {
      const exported = await window.crypto.subtle.exportKey('spki', key);
      const exportedAsBase64 = arrayBufferToBase64(exported);

      return exportedAsBase64;
    }
  };

  return {
    generateKeyPair,
    encrypt,
    decrypt,
    exportCryptoKey,
  };
};
