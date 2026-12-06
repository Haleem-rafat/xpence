enum ECountryCode {
  BAHRAIN = 'BH',
  UAE = 'AE',
  // EGYPT = 'EG',
}

enum ECurrencyCode {
  BAHRAIN = 'BHD',
  UAE = 'AED',
}

enum ECountryName {
  BAHRAIN = 'Bahrain',
  UAE = 'United Arab Emirates',
  // EGYPT = 'Egypt',
}

enum ECountryFlag {
  BAHRAIN = 'bahrain',
  UAE = 'uae',
  // EGYPT = 'egypt',
}

const countries = [
  ECountryCode.BAHRAIN,
  ECountryCode.UAE,
  // ECountryCode.EGYPT
];

const defaultCountryCode = ECountryCode.BAHRAIN;

const countriesMeta = {
  [ECountryCode.BAHRAIN]: {
    code: ECountryCode.BAHRAIN,
    name: ECountryName.BAHRAIN,
    flag: ECountryFlag.BAHRAIN,
  },
  [ECountryCode.UAE]: {
    code: ECountryCode.UAE,
    name: ECountryName.UAE,
    flag: ECountryFlag.UAE,
  },
  // [ECountryCode.EGYPT]: {
  //   code: ECountryCode.EGYPT,
  //   name: ECountryName.EGYPT,
  //   flag: ECountryFlag.EGYPT,
  // },
};

export {
  ECountryCode,
  ECountryName,
  ECurrencyCode,
  ECountryFlag,
  countries,
  defaultCountryCode,
  countriesMeta,
};
