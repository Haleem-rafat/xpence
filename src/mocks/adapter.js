// Axios adapter that answers API calls from in-memory data, so the demo runs
// without the Xpence backend or the discovery service. Set
// REACT_APP_USE_MOCKS=false to talk to the real servers instead.

const LATENCY = 220;

export const mocksEnabled = process.env.REACT_APP_USE_MOCKS !== 'false';

// The app stores the tokens in cookies and sends them back as bearer tokens,
// so hand out real-looking, unsigned JWTs and read the user back from them.
const b64 = obj =>
  btoa(unescape(encodeURIComponent(JSON.stringify(obj))))
    .replace(/=+$/, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

export const nowSeconds = () => Math.floor(Date.now() / 1000);

export function makeToken(claims, ttlSeconds) {
  const now = nowSeconds();
  return `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({
    ...claims,
    iat: now,
    exp: now + ttlSeconds,
  })}.demo`;
}

export function readToken(token) {
  try {
    const part = String(token).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(decodeURIComponent(escape(atob(part))));
  } catch {
    return null;
  }
}

export const ok = data => ({ data });

// The backend answers errors with a technicalMessage the screens show.
export const fail = (status, message) => ({
  status,
  data: { technicalMessage: message, message },
});

// The paginated shape every list endpoint uses.
export function paginate(list, query, pageSizeDefault = 20) {
  const get = k => query.get(k) || query.get(k.charAt(0).toUpperCase() + k.slice(1));
  const pageSize = Number(get('pageSize')) || pageSizeDefault;
  const page = Number(get('page')) || 1;
  const results = list.slice((page - 1) * pageSize, page * pageSize);
  return {
    Results: results,
    CurrentPage: page,
    PageCount: Math.max(1, Math.ceil(list.length / pageSize)),
    PageSize: pageSize,
    RowCount: list.length,
    FirstRowOnPage: list.length ? (page - 1) * pageSize + 1 : 0,
    LastRowOnPage: (page - 1) * pageSize + results.length,
  };
}

// FormData -> plain object. Files are kept as File objects.
function readForm(form) {
  const out = {};
  form.forEach((value, key) => {
    out[key] = value;
  });
  return out;
}

function readBody(data) {
  if (typeof FormData !== 'undefined' && data instanceof FormData) return readForm(data);
  if (!data || typeof data !== 'string') return data || {};
  try {
    return JSON.parse(data);
  } catch {
    return {};
  }
}

function parse(config) {
  // some endpoints are built from template literals that span lines
  const url = String(config.url || '').replace(/\s+/g, '');
  const base = String(config.baseURL || '').replace(/\s+/g, '');
  const full = /^https?:\/\//.test(url) ? url : `${base.replace(/\/+$/, '')}/${url.replace(/^\/+/, '')}`;
  const [rawPath, search = ''] = full.replace(/^https?:\/\/[^/]+/, '').split('?');
  const query = new URLSearchParams(search);
  Object.entries(config.params || {}).forEach(([k, v]) => query.set(k, v));
  const path = `/${rawPath.replace(/^\/+/, '').replace(/\/+$/, '')}`
    .replace(/\/+/g, '/')
    .replace(/^\/api(?=\/)/i, '');
  return { path, query };
}

const header = (config, name) => {
  const headers = config.headers || {};
  const key = Object.keys(headers).find(k => k.toLowerCase() === name);
  return key ? headers[key] : undefined;
};

// routes: [method, pattern, handler({ match, query, body, user, claims })];
// first match wins. Patterns are matched case-insensitively against the path
// without the /api prefix. `user` is the user id from the bearer token.
export function createMockAdapter(routes) {
  return function mockAdapter(config) {
    const method = (config.method || 'get').toLowerCase();
    const { path, query } = parse(config);
    const bearer = String(header(config, 'authorization') || '').replace(/^Bearer\s+/i, '');
    const claims = bearer ? readToken(bearer) : null;
    const valid = claims && claims.exp * 1000 > Date.now();
    const user = valid ? claims.sub : null;
    const route = routes.find(([m, pattern]) => m === method && pattern.test(path));

    if (!route) console.warn(`[mock] no route for ${method.toUpperCase()} ${path}`);

    let result;
    try {
      result = route
        ? route[2]({
            match: path.match(route[1]),
            query,
            body: readBody(config.data),
            user,
            claims: valid ? claims : null,
          })
        : fail(404, `No mock for ${method.toUpperCase()} ${path}`);
    } catch (e) {
      console.error(e);
      result = fail(500, 'Something went wrong, please try again!');
    }

    const raw = result.raw !== undefined;
    const response = {
      data: raw ? result.raw : JSON.parse(JSON.stringify(result.data ?? null)),
      status: result.status || 200,
      statusText: 'OK',
      headers: result.headers || {},
      config,
      request: {},
    };

    return new Promise((resolve, reject) =>
      setTimeout(() => {
        if (response.status >= 400) {
          const error = new Error(`Request failed with status code ${response.status}`);
          error.response = response;
          error.config = config;
          error.isAxiosError = true;
          reject(error);
        } else resolve(response);
      }, LATENCY),
    );
  };
}

export function installMocks(axiosInstances, routes) {
  if (!mocksEnabled) return;
  const adapter = createMockAdapter(routes);
  axiosInstances.forEach(instance => {
    instance.defaults.adapter = adapter;
  });
}
