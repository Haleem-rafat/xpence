// Mock versions of the Xpence endpoints the web app calls. Paths are matched
// without the /api prefix and case-insensitively, because the app mixes
// "Cards/v2.0" and "cards/v2.0".
import { fail, makeToken, nowSeconds, ok, paginate } from './adapter';
import * as db from './data';

const G = '([0-9a-f-]{36})';
const r = (method, path, handler) => [method, new RegExp(`^${path}$`, 'i'), handler];

const round = n => Math.round(n * 1000) / 1000;
const cardsBase = '/cards/v2\\.0';
const cardsV22 = '/cards/v2\\.2';

// ---------------------------------------------------------------- auth

const ACCESS_TTL = 12 * 3600;
const REFRESH_TTL = 30 * 86400;

const signIn = () => {
  const me = db.ME;
  const claims = { sub: me.UserAccountGuid, email: me.Email, business: db.BUSINESS_ID };
  return {
    AccessToken: makeToken(claims, ACCESS_TTL),
    AccessTokenExpiration: nowSeconds() + ACCESS_TTL,
    RefreshToken: makeToken({ ...claims, refresh: true }, REFRESH_TTL),
    RefreshTokenExpiration: nowSeconds() + REFRESH_TTL,
    UserInfo: {
      Features: db.ALL_FEATURES,
      BusinessAllowances: db.ALL_FEATURES,
      RoleInBusiness: me.RoleInBusiness,
      BusinessPersonStatus: 'Active',
      IsCardsOnboardingTokenExpired: false,
    },
  };
};

const pendingLogins = {};

const auth = [
  r('get', '/discovery/v1/discovery', () =>
    ok({ color: '#5233ff', name: 'Xpence Bahrain', publicKey: db.PUBLIC_KEY, uri: '/' }),
  ),
  r('post', '/auth/v3\\.0/web/request-otp', ({ body }) => {
    const email = String(body.Email || '').trim().toLowerCase();
    // any passcode works in the demo; the email has to be a team member's
    const member = db.people.find(p => p.Email.toLowerCase() === email);
    if (!member || member.RoleInBusiness === 'Employee')
      return fail(401, 'Attempted to perform an unauthorized operation.');
    const LoginToken = makeToken({ login: member.UserAccountGuid }, 600);
    pendingLogins[LoginToken] = member.UserAccountGuid;
    return ok({
      LoginToken,
      LoginTokenExpiration: nowSeconds() + 600,
      AttemptsLeft: 3,
      Last4DigitsPhoneNumber: member.MobileNo.slice(-4),
    });
  }),
  r('post', '/auth/v3\\.0/web/login', () => ok(signIn())),
  r('post', '/auth/v3\\.0/web/refresh', ({ claims }) =>
    claims ? ok(signIn()) : fail(401, 'Session expired'),
  ),
];

// ---------------------------------------------------------------- people

const teamMember = p => ({
  ...p,
  Cards: db.cardsOf(p.UserAccountGuid).map(c => ({
    Id: c.Id,
    UserId: c.UserId,
    CardNumber: c.CardNumber,
    CardStatus: c.CardStatus,
    CardType: c.CardType,
    Balance: c.Balance,
  })),
});

const team = [
  r('get', '/auth/v1\\.0/person/getmypersondetails', () => ok(db.personalInformation())),
  r('get', '/auth/v1\\.0/businesses/getmybusinessmobile', () => ok(db.company)),
  r('put', '/auth/v1\\.0/person/putmypersonphoto', ({ body }) => {
    const file = Object.values(body).find(v => v instanceof Blob);
    if (file) db.photos.person = file;
    return ok(true);
  }),
  r('post', '/auth/v1\\.0/businesses/uploadmycompanylogo', ({ body }) => {
    const file = Object.values(body).find(v => v instanceof Blob);
    if (file) db.photos.company = file;
    return ok(true);
  }),
  // no photo yet -> 404, and the app shows initials
  r('get', '/auth/v1\\.0/person/getmypersonphotothumbnail', () =>
    db.photos.person ? { raw: db.photos.person } : fail(404, 'No photo'),
  ),
  r('get', '/auth/v1\\.0/businesses/getmycompanylogo', () => ({
    raw: db.photos.company || db.companyLogo(),
  })),

  r('get', '/auth/v2\\.0/teammanagement/getteammemberinfos', () =>
    ok(db.people.map(teamMember)),
  ),
  r('get', `/auth/v2\\.0/teammanagement/getbusinessperson/${G}`, ({ match }) => {
    const p = db.people.find(x => x.BusinessPersonGuid === match[1]);
    return p ? ok(p) : fail(404, 'Team member not found');
  }),
  r('get', `/auth/v2\\.0/teammanagement/getbusinesspersonbyuserid/${G}`, ({ match }) => {
    const p = db.personById(match[1]);
    return p ? ok(p) : fail(404, 'Team member not found');
  }),
  r('post', '/auth/v2\\.0/teammanagement/createbusinesspersoninvitation', ({ body }) => {
    const email = String(body.Email || body.email || '').toLowerCase();
    if (email && db.people.some(p => p.Email.toLowerCase() === email))
      return fail(400, 'This email is already part of your team.');
    const userId = db.guid();
    const p = {
      ...db.people[db.people.length - 1],
      UserAccountGuid: userId,
      BusinessPersonGuid: db.guid(),
      PersonGuid: db.guid(),
      FirstName: body.FirstName || body.firstName || 'New',
      LastName: body.LastName || body.lastName || 'Member',
      Email: email || 'new.member@pearlbay.bh',
      MobileNo: body.MobileNo || body.mobileNo || '',
      Gender: body.Gender || 'Female',
      Title: body.Title || '',
      Designation: body.Designation || '',
      BusinessPersonStatus: 'Invited',
      CreatedOn: new Date().toISOString(),
    };
    db.people.push(p);
    return ok(p);
  }),
  r('put', '/auth/v2\\.0/teammanagement/updatebusinessperson', ({ body }) => {
    const id = body.BusinessPersonId || body.BusinessPersonGuid;
    const p = db.people.find(x => x.BusinessPersonGuid === id);
    if (!p) return fail(404, 'Team member not found');
    Object.entries(body).forEach(([k, v]) => {
      if (k in p && k !== 'BusinessPersonGuid' && v !== undefined) p[k] = v;
    });
    return ok(p);
  }),
  r('delete', '/auth/v2\\.0/teammanagement/deletebusinesspersoninvitation', ({ body }) => {
    const id = body.BusinessPersonGuid || body.BusinessPersonId || body.UserAccountGuid;
    const i = db.people.findIndex(
      p => p.BusinessPersonGuid === id || p.UserAccountGuid === id,
    );
    if (i > 0) db.people.splice(i, 1);
    return ok(true);
  }),
];

// ---------------------------------------------------------------- cards

const businessCard = c => ({ ...c, IsMyCard: c.UserId === db.ME.UserAccountGuid });
const byHolder = list => [...list].sort((a, b) => a.FullName.localeCompare(b.FullName));

const visibleTx = (list, query) => {
  const zero = String(query.get('WithoutZeroAmount')) === 'true';
  return list.filter(t => !zero || t.Amount !== 0);
};

const cardTransactions = (cardId, query) =>
  ok(
    paginate(
      visibleTx(
        db.transactions.filter(t => t.CardId === cardId),
        query,
      ),
      query,
    ),
  );

const findCard = id => db.cardById(id);

const cards = [
  r('get', `${cardsBase}/mybusiness/cards`, () => ok(byHolder(db.cards).map(businessCard))),
  r('get', `${cardsBase}/cards`, () => ok(db.cardsOf(db.ME.UserAccountGuid).map(businessCard))),
  r('get', `${cardsBase}/mybusiness/teammembers/${G}/cards`, ({ match }) =>
    ok(db.cardsOf(match[1]).map(businessCard)),
  ),
  r('get', `${cardsBase}/cards/${G}/limits`, ({ match }) => {
    const c = findCard(match[1]);
    return c ? ok(db.cardLimit(c)) : fail(404, 'Card not found');
  }),
  r('get', `${cardsBase}/mybusiness/teammembers/${G}/cards/${G}/limits`, ({ match }) => {
    const c = findCard(match[2]);
    return c ? ok(db.cardLimit(c)) : fail(404, 'Card not found');
  }),
  r('get', `${cardsBase}/cards/${G}/transactions`, ({ match, query }) =>
    cardTransactions(match[1], query),
  ),
  r('get', `${cardsV22}/mybusiness/teammembers/${G}/cards/${G}/transactions`, ({ match, query }) =>
    cardTransactions(match[2], query),
  ),
  r('post', `${cardsBase}/cards`, ({ body }) => {
    const owner = db.personById(body.UserId) || db.ME;
    const virtual = body.CardType === 'Virtual';
    const c = {
      ...db.cards[0],
      Id: db.guid(),
      UserId: owner.UserAccountGuid,
      FullName: `${owner.FirstName} ${owner.LastName}`,
      CardNumber: `535522******${String(1000 + Math.floor(Math.random() * 8999))}`,
      CardStatus: virtual ? 'Activated' : 'Created',
      CardType: virtual ? 'Virtual' : 'Plastic',
      Balance: 0,
      NickName: body.Nickname || (virtual ? 'Virtual card' : 'Physical card'),
      RequireActivationFrom: virtual ? '' : 'CardHolder',
      PhotoUrl: owner.PhotoUrl,
      PhotoThumbnailUrl: owner.PhotoThumbnailUrl,
    };
    db.cards.push(c);
    db.cardStates[c.Id] = { ...db.cardStates[db.cards[3].Id], CardId: c.Id };
    return ok({ ...c, CardId: c.Id, IsSuccess: true });
  }),
  r('post', `${cardsBase}/cards/${G}/freeze`, ({ match, body }) => {
    const c = findCard(match[1]);
    if (!c) return fail(404, 'Card not found');
    const byOwner = c.UserId === db.ME.UserAccountGuid;
    c.CardStatus = body.FreezeOn ? (byOwner ? 'SuspendedByUser' : 'SuspendedByManager') : 'Activated';
    return ok(c);
  }),
  r('post', `${cardsBase}/cards/${G}/sensitivedata`, ({ match }) => {
    const c = findCard(match[1]);
    if (!c) return fail(404, 'Card not found');
    return ok({
      CardData: {
        CardPan: `5355 2241 0937 ${c.CardNumber.slice(-4)}`,
        CVV: '274',
        ExpirationDate: c.CardExpireDate,
      },
    });
  }),
  r('get', `${cardsBase}/mybusiness/summary`, () => {
    const mine = db.cardsOf(db.ME.UserAccountGuid);
    const open = db.topUpRequests.filter(t => t.ProcessingStatus === 'Created');
    return ok({
      CardsSummary: {
        TotalBalance: round(db.cards.reduce((s, c) => s + c.Balance, 0)),
        TotalCardsCount: db.cards.length,
        OwnerBalance: round(mine.reduce((s, c) => s + c.Balance, 0)),
        OwnerCardsCount: mine.length,
      },
      TopUpRequestsSummary: {
        InProgressCount: open.length,
        InProgressTotalAmount: round(open.reduce((s, t) => s + t.Amount, 0)),
      },
    });
  }),
  r('post', `${cardsBase}/cards/${G}/changepin`, ({ match }) => {
    const c = findCard(match[1]);
    if (!c) return fail(404, 'Card not found');
    c.CardStatus = 'Activated';
    c.RequireActivationFrom = '';
    return ok(c);
  }),

  // internal endpoints
  r('get', `${cardsBase}/internal/business/[^/]+`, () => ok(byHolder(db.cards).map(businessCard))),
  r('get', `${cardsBase}/internal/cards/${G}`, ({ match }) => {
    const c = findCard(match[1]);
    return c ? ok(businessCard(c)) : fail(404, 'Card not found');
  }),
  r('post', `${cardsBase}/internal/checkcardlimits`, () => ok(true)),
  r('post', `${cardsBase}/internal/cards/${G}/topupfromwallet`, () => ok(true)),
];

// ---------------------------------------------------------------- card controls

const controls = [
  r('get', `/cardcontrol/v2\\.0/card/${G}/getstate`, ({ match }) =>
    db.cardStates[match[1]] ? ok(db.cardStates[match[1]]) : fail(404, 'Card not found'),
  ),
  r('post', `/cardcontrol/v2\\.0/card/${G}/updatecategories`, ({ match, body }) => {
    const state = db.cardStates[match[1]];
    if (!state) return fail(404, 'Card not found');
    if (body.Category === 'XpenceCategoriesControl' || body.Category === undefined) {
      state.XpenceCategoriesControlOn = !body.AllTransactionsAllowed;
    }
    const item = state.CategoriesAllowances.find(c => c.XpenceCc === body.Category);
    if (item) item.CategoryAllowed = body.AllTransactionsAllowed;
    return ok(state);
  }),
  r('post', `/cardcontrol/v2\\.0/card/${G}/updatepermissions`, ({ match, body }) => {
    const state = db.cardStates[match[1]];
    if (!state) return fail(404, 'Card not found');
    const type = body.CardControlPermissionType;
    if (type === 'XpenceCategoriesControl') state.XpenceCategoriesControlOn = body.AllTransactionsAllowed;
    else state[`${type}Allowed`] = body.AllTransactionsAllowed;
    return ok(state);
  }),
  r('post', `/cardcontrol/v2\\.0/card/${G}/cardcontrollimits/(\\w+)`, ({ match, body }) => {
    const state = db.cardStates[match[1]];
    if (!state) return fail(404, 'Card not found');
    if (match[2] === 'BalanceMaxAmount') {
      state.CardLimitAmountEnabled = body.Enabled;
      state.CardLimitAmount = Number(body.value) || 0;
    } else {
      state.PosTransactionLimitEnabled = body.Enabled;
      state.PosTransactionMaxAmount = Number(body.value) || 0;
    }
    return ok(state);
  }),
  r('post', `/cardcontrol/v2\\.0/card/${G}/setdefaultstate`, ({ match }) => ok(db.cardStates[match[1]])),
];

// ---------------------------------------------------------------- money movement

const moveToCard = (target, value) => {
  const c = findCard(target);
  if (!c) return null;
  c.Balance = round(c.Balance + value);
  const owner = db.personById(c.UserId);
  const tx = {
    ...db.transactions[0],
    Id: db.guid(),
    UserId: c.UserId,
    FirstName: owner.FirstName,
    LastName: owner.LastName,
    CardId: c.Id,
    TransactionDate: new Date().toISOString(),
    OperationType: 'TopUpFromCard',
    Status: 'Settled',
    MerchantName: 'Credit transfer',
    Amount: value,
    ExpenseCategory: 'TopUp',
    Note: '',
    HasNotes: false,
    Tag: '',
    HasTag: false,
    HasAttachments: false,
    Attachments: [],
    Mcc: 0,
    MerchantCountry: 'BH',
    ForeignCurrencyCode: '',
    ForeighCurrencyAmount: 0,
  };
  db.transactions.unshift(tx);
  return c;
};

const fromWallet = (walletId, targetId, value) => {
  const wallet = db.wallets.find(w => w.Id === walletId) || db.wallets[0];
  const v = Number(value) || 0;
  if (v <= 0) return fail(400, 'Please enter an amount.');
  if (v > wallet.Balance) return fail(400, 'Insufficient balance in the account.');
  const c = moveToCard(targetId, v);
  if (!c) return fail(404, 'Card not found');
  wallet.Balance = round(wallet.Balance - v);
  wallet.BalanceUpdatedAt = new Date().toISOString();
  const owner = db.personById(c.UserId);
  db.walletOperations.unshift({
    ...db.walletOperations[0],
    Id: db.guid(),
    Kind: 'Outgoing',
    Status: 'Completed',
    Amount: -v,
    CurrentBalance: wallet.Balance,
    CreatedAt: new Date().toISOString(),
    UpdatedAt: new Date().toISOString(),
    ReferenceType: 'AfsCard',
    ReferenceInfo: {
      AuthCode: String(100000 + Math.floor(Math.random() * 899999)),
      CardHolderName: `${owner.FirstName} ${owner.LastName}`,
      CardLastFour: c.CardNumber.slice(-4),
      CardType: c.CardType,
      Nickname: c.NickName,
      TransactionId: db.guid(),
      TransactionStatus: 'Settled',
    },
  });
  return ok({ IsSuccess: true, CardId: c.Id, Balance: c.Balance });
};

const fromCard = (sourceId, targetId, value) => {
  const source = findCard(sourceId);
  const v = Number(value) || 0;
  if (!source) return fail(404, 'Card not found');
  if (v <= 0) return fail(400, 'Please enter an amount.');
  if (v > source.Balance) return fail(400, 'Insufficient balance on the source card.');
  if (!moveToCard(targetId, v)) return fail(404, 'Card not found');
  source.Balance = round(source.Balance - v);
  const owner = db.personById(source.UserId);
  db.transactions.unshift({
    ...db.transactions[0],
    Id: db.guid(),
    UserId: source.UserId,
    FirstName: owner.FirstName,
    LastName: owner.LastName,
    CardId: source.Id,
    TransactionDate: new Date().toISOString(),
    OperationType: 'CardToCardDebitByOwner',
    MerchantName: 'Card to card transfer',
    Amount: -v,
    ExpenseCategory: 'TopUp',
  });
  return ok({ IsSuccess: true });
};

const account = [
  r('get', '/account\\.wallets/v2\\.0/wallets', ({ query }) => ok(paginate(db.wallets, query))),
  r('get', `/account\\.wallets/v2\\.0/wallets/${G}/operations`, ({ match, query }) =>
    ok(paginate(db.walletOperations.filter(o => o.WalletId === match[1]), query)),
  ),
  r('get', `/account\\.wallets/v2\\.0/operations/${G}`, ({ match }) => {
    const op = db.walletOperations.find(o => o.Id === match[1]);
    return op ? ok(op) : fail(404, 'Operation not found');
  }),
  r('post', '/account\\.wallets/v2\\.0/pipes/xpencecards/transferfromwallet', ({ body }) =>
    fromWallet(body.WalletId, body.CardId, body.Amount),
  ),
  r('post', '/topupfromcard/v2\\.0/transferfromcardtocard', ({ body }) =>
    fromCard(body.SourceCardId, body.TargetCardId, body.Amount),
  ),
];

// ---------------------------------------------------------------- expenses

const listTx = t => {
  const { Attachments, MerchantCountry, ForeignCurrencyCode, ForeighCurrencyAmount, ...rest } = t;
  return { ...rest, HasAttachments: Attachments.length > 0 };
};

const companyTransactions = ({ query }) => {
  let list = visibleTx(db.transactions, query);
  const type = query.get('TransactionType');
  if (type === 'Credit') list = list.filter(t => t.Amount > 0);
  if (type === 'Debit') list = list.filter(t => t.Amount < 0);
  const from = query.get('FromDate');
  const to = query.get('ToDate');
  if (from && from !== 'undefined') list = list.filter(t => t.TransactionDate >= new Date(from).toISOString());
  if (to && to !== 'undefined') {
    const end = new Date(to);
    end.setHours(23, 59, 59, 999);
    list = list.filter(t => t.TransactionDate <= end.toISOString());
  }
  const statuses = query.get('Statuses');
  if (statuses) list = list.filter(t => statuses.split(',').includes(t.Status));
  return ok(paginate(list.map(listTx), query));
};

const spending = () => db.transactions.filter(t => t.Amount < 0 && t.Status !== 'Declined');
const missing = filter =>
  spending().filter(t => {
    const noNote = !t.Note;
    const noReceipt = !t.Attachments.length;
    if (filter === 'WithoutNotes') return noNote && !noReceipt;
    if (filter === 'WithoutReceipt') return noReceipt && !noNote;
    return noNote && noReceipt;
  });

const details = t => {
  const c = findCard(t.CardId);
  const owner = db.personById(t.UserId);
  const foreign = Boolean(t.ForeignCurrencyCode);
  return {
    ExpenseCategory: t.ExpenseCategory,
    OperationType: t.OperationType,
    TransactionDate: t.TransactionDate,
    Amount: t.Amount,
    CurrencyCode: t.CurrencyCode,
    CardholderFirstName: owner?.FirstName || '',
    CardholderLastName: owner?.LastName || '',
    CardNumber: c?.CardNumber.slice(-4) || '',
    TransferReference: t.ExternalTransactionId,
    Status: t.Status,
    ExchangeRate: foreign ? round(Math.abs(t.ForeighCurrencyAmount / t.Amount)) : 1,
    ForeighCurrencyAmount: foreign ? t.ForeighCurrencyAmount : 0,
    ForeignCurrencyCode: t.ForeignCurrencyCode,
    TransactionMarkup: foreign ? round(Math.abs(t.Amount) * 0.02) : 0,
    MerchantName: t.MerchantName,
    MerchantCountry: t.MerchantCountry,
    BaseAmount: t.Amount,
    Note: t.Note,
    Tag: t.Tag,
    TransactionRegion: foreign ? 'Foreign' : 'Local',
    TransactionFee: 0,
    TransactionFeeForeignCurrency: '',
    RefundAmount: 0,
    ReasonCode: t.Status === 'Declined' ? 51 : 0,
    Attachments: t.Attachments,
  };
};

const tx = id => db.transactionById(id);

const csv = () => {
  const rows = [
    ['Date', 'Card holder', 'Card', 'Merchant', 'Category', 'Amount', 'Currency', 'Status', 'Note', 'Tag'],
    ...db.transactions.map(t => {
      const c = findCard(t.CardId);
      return [
        t.TransactionDate,
        `${t.FirstName} ${t.LastName}`,
        `*${c?.CardNumber.slice(-4)}`,
        t.MerchantName,
        t.ExpenseCategory,
        t.Amount.toFixed(3),
        t.CurrencyCode,
        t.Status,
        t.Note,
        t.Tag,
      ];
    }),
  ];
  return rows.map(row => row.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
};

const topUpDetails = t => {
  const approver = t.ApprovalUserId ? db.personById(t.ApprovalUserId) : null;
  return {
    ...t,
    ApprovalUserId: t.ApprovalUserId || '',
    ApprovalUserFirstName: approver?.FirstName || '',
    ApprovalUserLastName: approver?.LastName || '',
    RequestedUserFirstName: t.FirstName,
    RequestedUserLastName: t.LastName,
    FileName: '',
    MimeType: '',
    File: '',
    Thumbnail: '',
  };
};

const settleTopUp = (id, how, result) => {
  const t = db.topUpRequests.find(x => x.Id === id);
  if (!t) return fail(404, 'Request not found');
  if (result.status >= 400) return result;
  t.ProcessingStatus = 'ApprovedAndCharged';
  t.PaidAmount = t.Amount;
  t.TopUpType = how;
  t.ApprovalUserId = db.ME.UserAccountGuid;
  t.UpdatedDate = new Date().toISOString();
  t.Balance = findCard(t.TargetCardId)?.Balance ?? t.Balance;
  return ok(topUpDetails(t));
};

const expenses = [
  r('post', `${cardsV22}/mybusiness/cardtransactions`, companyTransactions),
  r('get', `${cardsBase}/mybusiness/transactions-report`, () => ({
    raw: csv(),
    headers: { 'content-type': 'text/csv' },
  })),
  r('post', `${cardsBase}/mybusiness/filteredtransactions`, ({ body, query }) => {
    const q = new URLSearchParams(query);
    if (body.page) q.set('page', body.page);
    if (body.pageSize) q.set('pageSize', body.pageSize);
    return ok(paginate(missing(body.filter).map(listTx), q));
  }),
  r('get', `${cardsBase}/mybusiness/filteredtransactionscount`, () =>
    ok({
      TransactionsWithoutNoteCount: missing('WithoutNotes').length,
      TransactionsWithoutReceiptCount: missing('WithoutReceipt').length,
      TransactionsWithoutNoteAndReceiptCount: missing('WithoutNoteAndReceipt').length,
    }),
  ),
  r('get', `${cardsBase}/mybusiness/teammembers/${G}/cards/${G}/transactions/${G}`, ({ match }) => {
    const t = tx(match[3]);
    return t ? ok(details(t)) : fail(404, 'Transaction not found');
  }),
  r('post', `${cardsBase}/cards/${G}/transactions/${G}/note`, ({ match, body }) => {
    const t = tx(match[2]);
    if (!t) return fail(404, 'Transaction not found');
    t.Note = body.Note || '';
    t.HasNotes = Boolean(t.Note);
    return ok(details(t));
  }),
  r('post', `${cardsBase}/cards/${G}/transactions/${G}/tag`, ({ match, body }) => {
    const t = tx(match[2]);
    if (!t) return fail(404, 'Transaction not found');
    t.Tag = body.Tag || '';
    t.HasTag = Boolean(t.Tag);
    return ok(details(t));
  }),
  r('get', `${cardsBase}/cards/${G}/transactions/${G}/attachments/${G}`, ({ match }) => {
    const a = tx(match[2])?.Attachments.find(x => x.Id === match[3]);
    if (!a) return fail(404, 'Receipt not found');
    const bytes = Uint8Array.from(atob(a.Thumbnail), ch => ch.charCodeAt(0));
    return { raw: new Blob([bytes], { type: a.MimeType }) };
  }),
  r('post', `${cardsBase}/mybusiness/teammembers/${G}/cards/${G}/transactions/${G}/attachments`, ({
    match,
    body,
  }) => {
    const t = tx(match[3]);
    if (!t) return fail(404, 'Transaction not found');
    const file = body.file;
    const id = db.guid();
    const done = (thumbnail, type) => {
      t.Attachments.push({ Id: id, MimeType: type, Thumbnail: thumbnail });
      t.HasAttachments = true;
    };
    if (file instanceof Blob) {
      // read before the mock answers (it waits a moment), so the receipt
      // is there when the drawer reloads
      const reader = new FileReader();
      reader.onload = () => done(String(reader.result).split(',')[1], file.type || 'image/png');
      reader.readAsDataURL(file);
    } else done(db.receiptImage(t.MerchantName, Math.abs(t.Amount).toFixed(3)), 'image/svg+xml');
    return ok({ Id: id });
  }),
  r('delete', `${cardsBase}/mybusiness/teammembers/${G}/cards/${G}/transactions/${G}/attachments/${G}`, ({
    match,
  }) => {
    const t = tx(match[3]);
    if (t) {
      t.Attachments = t.Attachments.filter(a => a.Id !== match[4]);
      t.HasAttachments = t.Attachments.length > 0;
    }
    return ok(true);
  }),

  r('get', `${cardsBase}/mybusiness/topuprequests`, () =>
    ok(db.topUpRequests.filter(t => t.ProcessingStatus === 'Created')),
  ),
  r('get', `${cardsBase}/mybusiness/topuprequests/${G}`, ({ match }) => {
    const t = db.topUpRequests.find(x => x.Id === match[1]);
    return t ? ok(topUpDetails(t)) : fail(404, 'Request not found');
  }),
  r('post', `${cardsBase}/topuprequests/${G}/reject`, ({ match, body }) => {
    const t = db.topUpRequests.find(x => x.Id === match[1]);
    if (!t) return fail(404, 'Request not found');
    t.ProcessingStatus = 'Declined';
    t.DeclineReason = body.Reason || '';
    t.ApprovalUserId = db.ME.UserAccountGuid;
    return ok(topUpDetails(t));
  }),
  r('post', `${cardsBase}/topuprequests/${G}/approvebyinternalcard`, ({ match, body }) =>
    settleTopUp(match[1], 'XpenceCard', fromCard(body.SourceCardId, body.TargetCardId, body.Amount)),
  ),
  r('post', `${cardsBase}/topuprequests/${G}/approvebyaccountwallet`, ({ match, body }) =>
    settleTopUp(match[1], 'Wallet', fromWallet(body.WalletId, body.TargetCardId, body.Amount)),
  ),
];

// getUserFeatures() calls the bare base url
const app = [r('get', '/', () => ok(db.ALL_FEATURES))];

export const routes = [...auth, ...team, ...cards, ...controls, ...account, ...expenses, ...app];
