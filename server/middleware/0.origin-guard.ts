// 源站直连防护：只接受经 nubia 转发并签名的请求。
// 直连 *.pages.dev / *.workers.dev 时没有签名 —— 一律 403。
const SOURCE_HOST = /\.(pages\.dev|workers\.dev)$/i;

function readEnv(event: any, key: string): string {
  const cf = event?.context?.cloudflare?.env;
  const v = cf?.[key] ?? (process.env as Record<string, string | undefined>)[key];
  return v == null ? "" : String(v);
}

async function signatureMatches(
  method: string,
  url: URL,
  ts: string,
  sig: string,
  secret: string,
): Promise<boolean> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const payload = method + "\n" + url.pathname + url.search + "\n" + ts;
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(payload)));
  const hex = Array.from(mac)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return hex === sig.toLowerCase();
}

export default defineEventHandler(async (event) => {
  if (readEnv(event, "ORIGIN_ENFORCE") === "0") {
    return;
  }

  // Nitro 出错时会再向自己发一次内部请求渲染 /__nuxt_error 页面，
  // 那次请求带的是原始签名，路径却变成 /__nuxt_error?... —— 必然 bad-sig。
  // 它只负责渲染错误页，不含业务数据，直接放行。
  if (getRequestURL(event).pathname.startsWith("/__nuxt_error")) {
    return;
  }

  const headers = getRequestHeaders(event);
  const host = (headers.host || "").toLowerCase();
  if (!SOURCE_HOST.test(host)) {
    return;
  }

  const secret = readEnv(event, "ORIGIN_SECRET");
  if (!secret) {
    setResponseHeader(event, "x-origin-guard", "misconfigured");
    setResponseStatus(event, 503);
    return "origin guard misconfigured";
  }

  const ts = headers["x-nubia-ts"] || "";
  const sig = headers["x-nubia-sig"] || "";

  let failure = "";
  if (!ts || !sig) {
    failure = "missing";
  } else if (Math.abs(Date.now() - Number(ts)) > 120_000) {
    failure = "stale";
  } else if (!(await signatureMatches(event.method, getRequestURL(event), ts, sig, secret))) {
    failure = "bad-sig";
  }

  if (getRequestHeaders(event)["x-nubia-debug"]) {
    const u = getRequestURL(event);
    setResponseHeader(event, "x-origin-seen-path", `${event.method} ${u.pathname}${u.search}`);
  }

  if (failure) {
    setResponseHeader(event, "x-origin-guard", failure);
    setResponseHeader(event, "cache-control", "no-store");
    setResponseStatus(event, 403);
    return "forbidden";
  }
});
