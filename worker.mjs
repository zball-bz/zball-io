// zball.io edge gate for WIP password-protected books.
// Invoked only for paths listed in wrangler.jsonc `assets.run_worker_first`
// (all other site routes bypass the Worker and serve static assets directly).
//
// Each locked book `/books/<slug>/*` reads its passphrase from the Worker
// secret `BOOK_PASS_<SLUG>` (e.g. `BOOK_PASS_APA`). Once unlocked, an
// HttpOnly cookie remembers access in the browser for 1 year.

const BOOK_RE = /^\/books\/([a-z0-9][a-z0-9-]*)(?:\/|$)/;
const NON_HTML_EXT = /\.(?!html$)[a-z0-9]+$/i;
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const enc = new TextEncoder();

async function hmacBytes(secret, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(message)));
}

function toHex(bytes) {
  let out = '';
  for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0');
  return out;
}

function fromHex(hex) {
  if (typeof hex !== 'string' || hex.length % 2 !== 0 || !/^[0-9a-f]*$/i.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function constantTimeEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

function getCookie(header, name) {
  if (!header) return null;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    if (part.slice(0, idx).trim() === name) return part.slice(idx + 1).trim();
  }
  return null;
}

function wantsHtml(request, pathname) {
  if (NON_HTML_EXT.test(pathname)) return false;
  const accept = request.headers.get('accept') ?? '';
  return !accept || accept.includes('text/html') || accept.includes('*/*');
}

function gateHtml({ error = '' } = {}) {
  const errBlock = error ? `<p class="err" role="alert">${error}</p>` : '';
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>需口令访问 · zball</title>
<style>
:root { --paper:#faf8f2; --ink:#1c1a17; --muted:#8a857c; --line:#e4dfd4; --accent:#1a5276; --err:#a93226; }
@media (prefers-color-scheme: dark) {
  :root { --paper:#191817; --ink:#e6e2da; --muted:#8f8b81; --line:#2e2c29; --accent:#7fb3f5; --err:#f1948a; }
}
* { margin:0; box-sizing:border-box; }
body { background:var(--paper); color:var(--ink); font-family:Georgia, "Noto Serif SC", serif;
  font-size:18px; line-height:1.5; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:1.5em; }
main { width:100%; max-width:22em; border:1px solid var(--line); border-radius:6px; padding:1.8em 1.6em; }
h1 { font-size:1.15em; margin-bottom:.45em; display:flex; align-items:center; gap:.4em; }
p.note { color:var(--muted); font-size:.9em; margin-bottom:1.2em; }
form { display:flex; gap:.5em; }
input[type=password] { flex:1; min-width:0; font:inherit; font-size:.92em; padding:.4em .65em;
  background:transparent; color:var(--ink); border:1px solid var(--line); border-radius:4px; }
input[type=password]:focus { outline:none; border-color:var(--accent); }
button { font:inherit; font-size:.92em; padding:.4em .9em; cursor:pointer;
  background:var(--accent); color:var(--paper); border:1px solid var(--accent); border-radius:4px; }
p.err { color:var(--err); font-size:.86em; margin-top:.75em; }
p.back { margin-top:1.3em; font-size:.86em; }
p.back a { color:var(--muted); text-decoration:none; }
p.back a:hover { color:var(--accent); }
</style>
</head>
<body>
<main>
  <h1><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4.5 7V5a3.5 3.5 0 1 1 7 0v2h.75c.69 0 1.25.56 1.25 1.25v5.5c0 .69-.56 1.25-1.25 1.25h-8.5c-.69 0-1.25-.56-1.25-1.25v-5.5C2.5 7.56 3.06 7 3.75 7H4.5Zm1.5 0h4V5a2 2 0 1 0-4 0v2Z"/></svg>写作中 · 需口令访问</h1>
  <p class="note">本书正在写作与修订阶段，输入口令后将在本浏览器中记住访问状态。</p>
  <form method="post">
    <input type="password" name="password" placeholder="输入访问口令" autocomplete="current-password" required autofocus>
    <button type="submit">进入</button>
  </form>
  ${errBlock}
  <p class="back"><a href="/books/">← 返回书目</a></p>
</main>
</body>
</html>`;
}

function gateResponse(status, html) {
  return new Response(html, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = BOOK_RE.exec(url.pathname);
    if (!match) return env.ASSETS.fetch(request);

    const slug = match[1];
    const secretKey = `BOOK_PASS_${slug.toUpperCase().replace(/-/g, '_')}`;
    const secret = typeof env[secretKey] === 'string' ? env[secretKey] : '';
    if (!secret) {
      return new Response('This book is currently locked and not configured.', {
        status: 503,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'cache-control': 'no-store',
          'x-robots-tag': 'noindex, nofollow',
        },
      });
    }

    const cookieName = `zb_book_${slug}`;
    const expectedToken = await hmacBytes(secret, `zb-book-gate-v1:${slug}`);

    if (request.method === 'POST') {
      let submitted = '';
      try {
        const form = await request.formData();
        const raw = form.get('password');
        submitted = typeof raw === 'string' ? raw : '';
      } catch {}
      const [want, got] = await Promise.all([
        hmacBytes(secret, `verify:${secret}`),
        hmacBytes(secret, `verify:${submitted}`),
      ]);
      if (!constantTimeEqual(want, got)) {
        return gateResponse(401, gateHtml({ error: '口令不正确，请重试。' }));
      }
      const secure = url.protocol === 'https:' ? '; Secure' : '';
      const cookie = `${cookieName}=${toHex(expectedToken)}; Path=/books/${slug}; Max-Age=${COOKIE_MAX_AGE}; HttpOnly; SameSite=Lax${secure}`;
      return new Response(null, {
        status: 303,
        headers: {
          location: url.pathname + url.search,
          'set-cookie': cookie,
          'cache-control': 'no-store',
        },
      });
    }

    const cookieHex = getCookie(request.headers.get('cookie'), cookieName);
    const unlocked = constantTimeEqual(fromHex(cookieHex), expectedToken);
    if (!unlocked) {
      if (wantsHtml(request, url.pathname)) return gateResponse(401, gateHtml());
      return new Response('Unauthorized', {
        status: 401,
        headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' },
      });
    }

    const assetResp = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResp.headers);
    headers.set('cache-control', 'private, no-cache');
    headers.set('x-robots-tag', 'noindex, nofollow');
    return new Response(assetResp.body, {
      status: assetResp.status,
      statusText: assetResp.statusText,
      headers,
    });
  },
};
