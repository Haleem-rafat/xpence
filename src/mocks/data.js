// Sample data for one small company in Manama, Bahrain: its team, their
// Xpence cards, the company wallets and a few months of card spending.
// Everything lives in memory and resets on reload.

export const DEMO_EMAIL = 'yousif@pearlbay.bh';
export const DEMO_PASSCODE = '123456';
export const CURRENCY = 'BHD';

export const PUBLIC_KEY = [
  '-----BEGIN PUBLIC KEY-----',
  'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDCzoiGIBG3SmMGhCtbjWyaMKEt',
  'FUwkkwGyeCZ6tdY5cDM5MChtQfos2G5L4tzMw/XONHCpifTewipAD6t0p/tDuH2M',
  'kQN3YkOkDpySzI/eFBGX5nY/So/qt7lIPwN8Tbn0mY+9h0pwyJfC57rk+9XlUh62',
  '1uRW+KoFH5xO7LUJbwIDAQAB',
  '-----END PUBLIC KEY-----',
];

// Deterministic GUIDs, so links and screenshots stay stable between reloads.
let seq = 0;
export const guid = () => {
  seq += 1;
  const n = String(seq).padStart(12, '0');
  return `5f2c9a1e-7b4d-4c3a-9e1f-${n}`;
};

// A seeded random generator, for the same reason.
let seed = 20240611;
const rand = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};
const pick = list => list[Math.floor(rand() * list.length)];
const amount = (min, max) => Math.round((min + rand() * (max - min)) * 1000) / 1000;

const DAY = 86400000;
export const daysAgo = (days, hour = 10, minute = 0) => {
  const d = new Date(Date.now() - days * DAY);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
};

export const BUSINESS_ID = guid();
export const ALL_FEATURES = [
  'Cards',
  'Wallets',
  'Invoices',
  'TeamManagement',
  'TeamCardsManagement',
];

export const company = {
  businessName: 'Pearl Bay Creative W.L.L.',
  addressLine1: 'Office 1204, Almoayyed Tower',
  addressLine2: 'Road 2832, Block 428',
  addressLine3: 'Seef District',
  addressCity: 'Manama',
  businessInCountryCode: 'BH',
  addressPostCode: '428',
  taxNumber: '220019843700002',
  email: 'hello@pearlbay.bh',
  phone: '+973 1700 4821',
  isVatPayer: true,
  bankAccounts: [
    {
      bankAccountGuid: guid(),
      number: '0029 4471 0083',
      bankName: 'National Bank of Bahrain',
      swiftCode: 'NBOBBHBM',
      iban: 'BH67NBOB00000294471008',
      countryCode: 'BH',
      branchName: 'Seef',
    },
  ],
};

// ---------------------------------------------------------------- team

const person = (p, i) => {
  const userId = guid();
  return {
    UserAccountGuid: userId,
    BusinessGuid: BUSINESS_ID,
    BusinessPersonGuid: guid(),
    PersonGuid: guid(),
    Title: p.gender === 'Male' ? 'Mr' : 'Ms',
    FirstName: p.first,
    LastName: p.last,
    Email: p.email,
    Gender: p.gender,
    MobileNo: p.mobile,
    PhotoThumbnailUrl: '',
    PhotoUrl: '',
    BusinessPersonStatus: p.status || 'Active',
    Designation: p.designation,
    Features: p.role === 'Employee' ? ['Cards'] : ALL_FEATURES,
    PersonRoleInBusiness: p.role,
    RoleInBusiness: p.role,
    XPersonCode: `XP-${String(40211 + i * 37)}`,
    AddressLine1: p.address || 'Building 2504, Road 2832',
    AddressLine2: p.block || 'Block 428',
    City: p.city || 'Manama',
    CountryCode: 'BH',
    PostalCode: p.postal || '428',
    CreatedOn: daysAgo(400 - i * 31),
    Dob: p.dob,
    ExternalOnfidoCheckCompleted: true,
    OnfidoCheckCompleted: p.status !== 'Invited',
    OwnershipPercentage: p.ownership || 0,
    ObProcessPersonStates: [],
  };
};

export const people = [
  {
    first: 'Yousif',
    last: 'Al-Mahmood',
    email: DEMO_EMAIL,
    gender: 'Male',
    mobile: '+973 3912 4407',
    designation: 'Founder & Managing Director',
    role: 'SoleFounder',
    dob: '1986-03-14',
    ownership: 100,
  },
  {
    first: 'Mariam',
    last: 'Janahi',
    email: 'mariam@pearlbay.bh',
    gender: 'Female',
    mobile: '+973 3655 1820',
    designation: 'Finance Manager',
    role: 'Employee',
    dob: '1990-07-02',
    address: 'Flat 21, Building 118',
    block: 'Block 338',
    city: 'Adliya',
    postal: '338',
  },
  {
    first: 'Sara',
    last: 'Bucheeri',
    email: 'sara@pearlbay.bh',
    gender: 'Female',
    mobile: '+973 3388 0451',
    designation: 'Marketing Lead',
    role: 'Employee',
    dob: '1993-11-23',
  },
  {
    first: 'Ali',
    last: 'Hasan',
    email: 'ali@pearlbay.bh',
    gender: 'Male',
    mobile: '+973 3442 9017',
    designation: 'Senior Designer',
    role: 'Employee',
    dob: '1995-01-09',
    city: 'Riffa',
    block: 'Block 901',
    postal: '901',
  },
  {
    first: 'Omar',
    last: 'Fakhro',
    email: 'omar@pearlbay.bh',
    gender: 'Male',
    mobile: '+973 3201 7744',
    designation: 'Lead Developer',
    role: 'Employee',
    dob: '1991-05-30',
  },
  {
    first: 'Noor',
    last: 'Al-Sayed',
    email: 'noor@pearlbay.bh',
    gender: 'Female',
    mobile: '+973 3977 6612',
    designation: 'Account Manager',
    role: 'Employee',
    dob: '1994-09-17',
    city: 'Muharraq',
    block: 'Block 210',
    postal: '210',
  },
  {
    first: 'Faisal',
    last: 'Al-Jishi',
    email: 'faisal@pearlbay.bh',
    gender: 'Male',
    mobile: '+973 3610 2283',
    designation: 'Video Producer',
    role: 'Freelancer',
    dob: '1989-12-04',
  },
  {
    first: 'Huda',
    last: 'Mattar',
    email: 'huda@pearlbay.bh',
    gender: 'Female',
    mobile: '+973 3155 9038',
    designation: 'Junior Designer',
    role: 'Employee',
    dob: '1999-04-21',
    status: 'Invited',
  },
].map(person);

export const ME = people[0];

// Photos uploaded during the visit, by owner.
export const photos = {};

// The company logo: the initials on the brand colour.
export const companyLogo = () =>
  new Blob(
    [
      '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" rx="32" fill="#0b1a33"/><circle cx="118" cy="44" r="14" fill="#04d9c4"/><text x="80" y="104" font-family="Georgia, serif" font-size="64" font-weight="bold" fill="#fff" text-anchor="middle">PB</text></svg>',
    ],
    { type: 'image/svg+xml' },
  );
export const personById = id => people.find(p => p.UserAccountGuid === id);

export const personalInformation = () => ({
  personGuid: ME.PersonGuid,
  userAccountGuid: ME.UserAccountGuid,
  personStatus: 'Active',
  firstName: ME.FirstName,
  lastName: ME.LastName,
  emailAddress: ME.Email,
  phoneNumber: ME.MobileNo,
  dateOfBirth: ME.Dob,
  placeOfBirthCountryCode: 'BH',
  ownershipPercentage: 100,
  residenceAddressLine1: 'Villa 77, Road 4113',
  residenceAddressLine2: 'Block 541',
  residenceAddressCity: 'Saar',
  residenceCountryCode: 'BH',
  residenceAddressPostCode: '541',
  countryIdNumber: 860314772,
  countryIdExpDate: '2029-03-14',
  isUsaCitizen: false,
  placeOfBirthCity: 'Manama',
  gender: 'Male',
  obProcessPersonRole: 'Director',
  personRoleInBusiness: 'SoleFounder',
  nationalityCountries: ['BH'],
  personPosition: ME.Designation,
  xPersonCode: ME.XPersonCode,
  businessPersonCreatedOn: ME.CreatedOn,
  createdOn: ME.CreatedOn,
  lastUpdatedOn: daysAgo(12),
  photoUrl: ME.PhotoUrl,
});

// ---------------------------------------------------------------- cards

const expiry = months => {
  const d = new Date();
  d.setMonth(d.getMonth() + months, 1);
  return d.toISOString();
};

const card = (owner, type, nick, balance, status = 'Activated', last4) => ({
  Id: guid(),
  UserId: owner.UserAccountGuid,
  FullName: `${owner.FirstName} ${owner.LastName}`,
  CardNumber: `535522******${last4}`,
  CardExpireDate: expiry(type === 'Virtual' ? 24 : 38),
  CardStatus: status,
  Balance: balance,
  CurrencyCode: CURRENCY,
  CardType: type,
  RequireActivationFrom: status === 'Created' ? 'CardHolder' : '',
  CardProgramId: 'XPN-BH-01',
  NickName: nick,
  PhotoThumbnailUrl: owner.PhotoThumbnailUrl,
  PhotoUrl: owner.PhotoUrl,
  MaxBalance: 5000,
});

const [yousif, mariam, sara, ali, omar, noor, faisal] = people;

export const cards = [
  card(yousif, 'Plastic', 'Company card', 1840.275, 'Activated', '4417'),
  card(yousif, 'Virtual', 'Software subscriptions', 612.5, 'Activated', '8032'),
  card(mariam, 'Plastic', 'Finance', 935.12, 'Activated', '2290'),
  card(sara, 'Virtual', 'Ads & social', 1210.0, 'Activated', '5561'),
  card(sara, 'Plastic', 'Events', 148.4, 'Activated', '7105'),
  card(ali, 'Plastic', 'Design supplies', 86.75, 'SuspendedByManager', '3348'),
  card(omar, 'Virtual', 'Cloud & tools', 420.33, 'Activated', '9174'),
  card(noor, 'Plastic', 'Client meetings', 264.9, 'Activated', '6620'),
  card(faisal, 'Plastic', 'Production', 0, 'Created', '1093'),
];

export const cardById = id => cards.find(c => c.Id === id);
export const cardsOf = userId => cards.filter(c => c.UserId === userId);

// Card controls kept per card.
const CATEGORIES = [
  'Entertainment',
  'EquipmentAndMaterials',
  'Marketing',
  'Transportation',
  'Services',
  'Meals',
  'Office',
  'Phone',
  'Software',
  'Travel',
  'Cash',
];

export const cardStates = {};
cards.forEach((c, i) => {
  cardStates[c.Id] = {
    CardId: c.Id,
    OnlineTransactionsAllowed: true,
    InternationalTransactionsAllowed: i !== 7,
    PosTransactionsAllowed: c.CardType !== 'Virtual',
    AtmTransactionsAllowed: i === 0,
    ContactlessTransactionsAllowed: c.CardType !== 'Virtual',
    CardLimitAmountEnabled: true,
    CardLimitAmount: c.UserId === yousif.UserAccountGuid ? 5000 : 2000,
    PosTransactionLimitEnabled: i > 1,
    PosTransactionMaxAmount: i > 1 ? 500 : 0,
    XpenceCategoriesControlOn: i > 2,
    CategoriesAllowances: CATEGORIES.map(cat => ({
      XpenceCc: cat,
      CategoryAllowed: i <= 2 || !(cat === 'Cash' || (cat === 'Entertainment' && i !== 4)),
    })),
  };
});

export const cardLimit = c => ({
  CardLimitAmount: cardStates[c.Id]?.CardLimitAmount ?? 2000,
  CurrencyCode: CURRENCY,
  DailyCurrentTopupCount: 1,
  DailyCurrentTopupSum: 150,
  DailyMaxTopupAmount: 3000,
  DailyMaxTopupCount: 10,
  MaxCardsPerCompany: 50,
  MaxTopupAmount: 5000,
  MinTopupAmount: 1,
  MonthlyCurrentTopupSum: 1650,
  MonthlyMaxTopupAmount: 20000,
  OwnerCardLimitAmount: 5000,
  POsSingleTransactionLimitAmount: cardStates[c.Id]?.PosTransactionMaxAmount || 1000,
});

// ---------------------------------------------------------------- wallets

export const wallets = [
  {
    BusinessName: company.businessName,
    MaxBalanceLimit: 100000,
    Id: guid(),
    BusinessId: BUSINESS_ID,
    CurrencyCode: CURRENCY,
    CountryCode: 'BH',
    Balance: 18452.64,
    Code: 'WLT-BH-000412',
    IBAN: 'BH29XPNC00010000412001',
    Status: 'Active',
    BalanceUpdatedAt: daysAgo(0, 9, 12),
    CreatedAt: daysAgo(400),
    UpdatedAt: daysAgo(0, 9, 12),
    Nickname: 'Main account',
  },
];

// ---------------------------------------------------------------- card spending

const MERCHANTS = {
  Software: [
    ['Adobe Creative Cloud', 5734, 22.9, 31.5],
    ['Figma', 5734, 5.7, 17.2],
    ['Google Workspace', 5734, 18.0, 42.0],
    ['Slack Technologies', 5734, 9.8, 26.4],
    ['Notion Labs', 5734, 3.8, 11.4],
    ['Amazon Web Services', 4816, 48.0, 186.0],
    ['GitHub', 5734, 7.5, 15.1],
  ],
  Marketing: [
    ['Meta Platforms Ads', 7311, 75.0, 320.0],
    ['Google Ads', 7311, 60.0, 280.0],
    ['LinkedIn Ads', 7311, 45.0, 190.0],
    ['Snapchat Ads', 7311, 30.0, 120.0],
    ['Al Ayam Printing', 2741, 35.0, 140.0],
  ],
  Meals: [
    ['Costa Coffee Seef Mall', 5814, 2.4, 9.6],
    ['Talabat', 5812, 6.5, 28.0],
    ['Haji\'s Cafe', 5812, 4.2, 18.5],
    ['Saffron by Jena', 5812, 12.0, 46.0],
    ['Lilou Artisan Patisserie', 5812, 8.5, 34.0],
  ],
  Transportation: [
    ['Careem', 4121, 2.1, 9.8],
    ['Uber', 4121, 2.4, 8.9],
    ['BAPCO Petrol Station', 5541, 7.0, 15.0],
  ],
  Office: [
    ['Jashanmal Stationery', 5943, 6.0, 38.0],
    ['IKEA Bahrain', 5712, 22.0, 160.0],
    ['Lulu Hypermarket', 5411, 4.0, 26.0],
  ],
  EquipmentAndMaterials: [
    ['Sharaf DG', 5732, 35.0, 420.0],
    ['Virgin Megastore', 5732, 18.0, 95.0],
    ['B&H Photo Video', 5946, 60.0, 380.0],
  ],
  Phone: [
    ['Batelco', 4814, 15.0, 45.0],
    ['Zain Bahrain', 4814, 12.0, 30.0],
  ],
  Travel: [
    ['Gulf Air', 4511, 85.0, 310.0],
    ['Booking.com', 7011, 60.0, 240.0],
    ['Four Seasons Bahrain Bay', 7011, 95.0, 180.0],
  ],
  Services: [
    ['Aramex', 4215, 4.0, 22.0],
    ['DHL Express', 4215, 6.0, 35.0],
    ['Sijilat Registration', 9399, 10.0, 50.0],
  ],
  Entertainment: [
    ['Cineco Seef', 7832, 7.0, 24.0],
    ['Bahrain International Circuit', 7941, 25.0, 90.0],
  ],
};

// Which kinds of spending each card sees most.
const CARD_MIX = [
  ['Meals', 'Travel', 'Transportation', 'Services', 'Office'],
  ['Software', 'Software', 'Software'],
  ['Services', 'Office', 'Phone', 'Meals'],
  ['Marketing', 'Marketing', 'Marketing', 'Software'],
  ['Meals', 'Entertainment', 'Marketing'],
  ['EquipmentAndMaterials', 'Office', 'Meals'],
  ['Software', 'Software', 'EquipmentAndMaterials'],
  ['Meals', 'Meals', 'Transportation', 'Entertainment'],
  [],
];

const NOTES = [
  'Client lunch - Gulf Hotel rebrand',
  'Monthly subscription',
  'Instagram campaign for Seef Mall launch',
  'Team coffee before the pitch',
  'Taxi to client meeting in Muharraq',
  'Printer paper and markers',
  'Hosting for client websites',
  'Courier for signed contracts',
  'Flights for Riyadh pitch',
];
const TAGS = ['Client: Gulf Hotel', 'Client: Seef Mall', 'Internal', 'Pitch', 'Q3 campaign'];

const authCode = () => String(100000 + Math.floor(rand() * 899999));

export const transactions = [];

const addTx = (c, days, data) => {
  const owner = personById(c.UserId);
  const tx = {
    UserId: c.UserId,
    FirstName: owner.FirstName,
    LastName: owner.LastName,
    PhotoUrl: owner.PhotoUrl,
    PhotoThumbnailUrl: owner.PhotoThumbnailUrl,
    Id: guid(),
    CardId: c.Id,
    TransactionDate: daysAgo(days, 8 + Math.floor(rand() * 12), Math.floor(rand() * 60)),
    OperationType: 'Pos',
    Status: 'Settled',
    MerchantName: '',
    Amount: 0,
    CurrencyCode: CURRENCY,
    ExpenseCategory: 'Unknown',
    HasAttachments: false,
    AuthCode: authCode(),
    Note: '',
    HasNotes: false,
    Tag: '',
    HasTag: false,
    Mcc: 0,
    ExternalTransactionId: `EXT${Math.floor(rand() * 1e10)}`,
    Attachments: [],
    MerchantCountry: 'BH',
    ForeignCurrencyCode: '',
    ForeighCurrencyAmount: 0,
    ...data,
  };
  tx.HasNotes = Boolean(tx.Note);
  tx.HasTag = Boolean(tx.Tag);
  tx.HasAttachments = tx.Attachments.length > 0;
  transactions.push(tx);
  return tx;
};

const FOREIGN = {
  Software: ['US', 'USD', 2.6596],
  Marketing: ['IE', 'USD', 2.6596],
  Travel: ['AE', 'AED', 9.7656],
};

// A receipt is a small generated image, so the demo needs no files. The API
// sends thumbnails as bare base64.
export const receiptImage = (merchant, total) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320"><rect width="240" height="320" fill="#fff"/><rect x="0" y="0" width="240" height="48" fill="#3c2b8f"/><text x="120" y="30" font-family="Arial" font-size="15" fill="#fff" text-anchor="middle">${merchant
    .replace(/&/g, '&amp;')
    .replace(/'/g, '&apos;')}</text><g font-family="Arial" font-size="12" fill="#333"><text x="20" y="90">Tax invoice</text><text x="20" y="120">Item</text><text x="220" y="120" text-anchor="end">${total}</text><text x="20" y="145">VAT 10%</text><text x="220" y="145" text-anchor="end">incl.</text><line x1="20" y1="165" x2="220" y2="165" stroke="#999"/><text x="20" y="190" font-weight="bold">Total BHD</text><text x="220" y="190" text-anchor="end" font-weight="bold">${total}</text><text x="120" y="280" text-anchor="middle" fill="#888">Thank you</text></g></svg>`;
  return btoa(svg);
};

cards.forEach((c, ci) => {
  const mix = CARD_MIX[ci];
  if (!mix.length) return;

  // monthly top-ups to the card
  for (let m = 0; m < 4; m += 1) {
    addTx(c, 3 + m * 30, {
      OperationType: 'TopUpFromCard',
      MerchantName: 'Credit transfer',
      ExpenseCategory: 'TopUp',
      Amount: ci === 0 ? 1500 : 400 + Math.round(rand() * 6) * 50,
      Mcc: 0,
    });
  }

  const count = ci <= 3 ? 22 : 12;
  for (let i = 0; i < count; i += 1) {
    const category = pick(mix);
    const [merchant, mcc, min, max] = pick(MERCHANTS[category]);
    const value = amount(min, max);
    const days = Math.floor(rand() * 115);
    const foreign = FOREIGN[category] && rand() < 0.7 ? FOREIGN[category] : null;
    const withNote = rand() < 0.55;
    const withReceipt = rand() < 0.5;
    addTx(c, days, {
      OperationType: c.CardType === 'Virtual' || category === 'Software' ? 'Internet' : pick(['Pos', 'Pos', 'Online']),
      MerchantName: merchant,
      ExpenseCategory: category,
      Amount: -value,
      Mcc: mcc,
      Status: days < 2 ? 'Authorised' : 'Settled',
      Note: withNote ? pick(NOTES) : '',
      Tag: rand() < 0.35 ? pick(TAGS) : '',
      MerchantCountry: foreign ? foreign[0] : 'BH',
      ForeignCurrencyCode: foreign ? foreign[1] : '',
      ForeighCurrencyAmount: foreign ? Math.round(value * foreign[2] * 100) / 100 : 0,
      Attachments: withReceipt
        ? [
            {
              Id: guid(),
              MimeType: 'image/svg+xml',
              Thumbnail: receiptImage(merchant, value.toFixed(3)),
            },
          ]
        : [],
    });
  }
});

// one declined payment, so the status shows up in the list
addTx(cards[5], 6, {
  OperationType: 'Pos',
  MerchantName: 'Sharaf DG',
  ExpenseCategory: 'EquipmentAndMaterials',
  Amount: -512.0,
  Mcc: 5732,
  Status: 'Declined',
});

transactions.sort((a, b) => (a.TransactionDate < b.TransactionDate ? 1 : -1));

export const transactionById = id => transactions.find(t => t.Id === id);

// ---------------------------------------------------------------- wallet operations

export const walletOperations = [];
const addOperation = (days, data) => {
  walletOperations.push({
    Id: guid(),
    WalletId: wallets[0].Id,
    BusinessId: BUSINESS_ID,
    Kind: 'Outgoing',
    Status: 'Completed',
    Walletcode: wallets[0].Code,
    OperationCode: `OP-${String(880100 + walletOperations.length * 7)}`,
    CurrentBalance: 0,
    Amount: 0,
    CurrencyCode: CURRENCY,
    CreatedAt: daysAgo(days, 9 + (walletOperations.length % 8), (walletOperations.length * 13) % 60),
    UpdatedAt: daysAgo(days, 10),
    ReferenceType: 'AfsCard',
    ReferenceCode: `REF${String(5512000 + walletOperations.length * 31)}`,
    InternalReferenceId: guid(),
    ExternalRefernceId: `EXT-${String(774100 + walletOperations.length)}`,
    ReferenceInfo: {
      AuthCode: authCode(),
      CardHolderName: '',
      CardLastFour: '',
      CardType: '',
      Nickname: '',
      TransactionId: '',
      TransactionStatus: 'Settled',
    },
    ...data,
  });
};

const INVOICE_PAYERS = [
  ['Gulf Hotel Bahrain', 4200],
  ['Seef Properties', 3150],
  ['Bahrain Airport Company', 6800],
  ['Al Salam Bank', 2750],
  ['Tamkeen', 5400],
];

for (let m = 0; m < 4; m += 1) {
  const [payer, value] = INVOICE_PAYERS[m % INVOICE_PAYERS.length];
  addOperation(8 + m * 30, {
    Kind: 'Incoming',
    Amount: value,
    ReferenceType: 'Invoice',
    ReferenceInfo: {
      AuthCode: '',
      CardHolderName: payer,
      CardLastFour: '',
      CardType: '',
      Nickname: `Invoice INV-${2041 + m}`,
      TransactionId: '',
      TransactionStatus: 'Settled',
    },
  });
  addOperation(15 + m * 30, {
    Kind: 'Incoming',
    Amount: 2500 + m * 400,
    ReferenceType: 'Bank',
    ReferenceInfo: {
      AuthCode: '',
      CardHolderName: 'National Bank of Bahrain',
      CardLastFour: '',
      CardType: '',
      Nickname: 'Transfer from NBB current account',
      TransactionId: '',
      TransactionStatus: 'Settled',
    },
  });
  cards
    .filter(c => c.CardStatus !== 'Created')
    .forEach((c, i) => {
      const owner = personById(c.UserId);
      addOperation(3 + m * 30 + (i % 3), {
        Kind: 'Outgoing',
        Amount: -(i === 0 ? 1500 : 400 + ((i * 3 + m) % 6) * 50),
        ReferenceType: 'AfsCard',
        ReferenceInfo: {
          AuthCode: authCode(),
          CardHolderName: `${owner.FirstName} ${owner.LastName}`,
          CardLastFour: c.CardNumber.slice(-4),
          CardType: c.CardType,
          Nickname: c.NickName,
          TransactionId: guid(),
          TransactionStatus: 'Settled',
        },
      });
    });
}

addOperation(1, {
  Kind: 'Incoming',
  Status: 'Processing',
  Amount: 1980,
  ReferenceType: 'Invoice',
  ReferenceInfo: {
    AuthCode: '',
    CardHolderName: 'Bahrain Airport Company',
    CardLastFour: '',
    CardType: '',
    Nickname: 'Invoice INV-2046',
    TransactionId: '',
    TransactionStatus: 'Authorised',
  },
});

walletOperations.sort((a, b) => (a.CreatedAt < b.CreatedAt ? 1 : -1));
// running balance, newest first
{
  let balance = wallets[0].Balance;
  walletOperations.forEach(op => {
    op.CurrentBalance = Math.round(balance * 1000) / 1000;
    if (op.Status === 'Completed') balance -= op.Amount;
  });
}

// ---------------------------------------------------------------- top-up requests

const topUp = (owner, c, value, days, time, note = '', status = 'Created') => ({
  PhotoThumbnailUrl: owner.PhotoThumbnailUrl,
  PhotoUrl: owner.PhotoUrl,
  Title: owner.Title,
  Balance: c.Balance,
  FirstName: owner.FirstName,
  LastName: owner.LastName,
  RoleInBusiness: owner.RoleInBusiness,
  Id: guid(),
  BusinessId: BUSINESS_ID,
  UserId: owner.UserAccountGuid,
  TargetCardId: c.Id,
  TargetCardLast4Digits: c.CardNumber.slice(-4),
  SourceCardLast4Digits: '',
  ProcessingStatus: status,
  Amount: value,
  PaidAmount: 0,
  CurrencyCode: CURRENCY,
  CreatedDate: daysAgo(days, ...time),
  UpdatedDate: daysAgo(days, ...time),
  Note: note,
  TopUpType: 'None',
  DeclineReason: '',
  Code: `TUR-${String(3100 + days * 3)}`,
  TopUpReferenceId: '',
});

export const topUpRequests = [
  topUp(sara, cards[3], 750, 0, [9, 42], 'Budget for the Seef Mall Instagram campaign next week'),
  topUp(noor, cards[7], 150, 1, [16, 5], 'Client dinner with Gulf Hotel team on Thursday'),
  topUp(omar, cards[6], 220, 2, [11, 18], 'AWS bill is higher this month after the launch'),
  topUp(mariam, cards[2], 300, 4, [13, 51], 'Sijilat renewal and courier fees'),
];
