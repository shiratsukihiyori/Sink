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
  target: string,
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
  const payload = method + "\n" + target + "\n" + ts;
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

  // 直接读底层 request，避免不同 h3 版本下 getRequestHeaders/getRequestURL 行为差异
  // （新版 h3 依赖 event.req.headers.entries，Node 端会直接抛错）。
  const nodeHeaders = (event.node?.req?.headers ?? {}) as Record<string, string | undefined>;
  const host = String(nodeHeaders.host ?? nodeHeaders[":authority"] ?? "").toLowerCase();
  if (!SOURCE_HOST.test(host)) {
    return;
  }

  const rawPath = String((event as any).path ?? "");
  const queryIndex = rawPath.indexOf("?");
  const pathname = queryIndex === -1 ? rawPath : rawPath.slice(0, queryIndex);
  const target = queryIndex === -1 ? rawPath : rawPath;

  // Nitro 出错时会再向自己发一次内部请求渲染 /__nuxt_error 页面，
  // 那次请求带的是原始签名，路径却变成 /__nuxt_error?... —— 必然 bad-sig。
  // 它只负责渲染错误页，不含业务数据，直接放行。
  if (pathname.startsWith("/__nuxt_error")) {
    return;
  }

  const secret = readEnv(event, "ORIGIN_SECRET");
  if (!secret) {
    setResponseHeader(event, "x-origin-guard", "misconfigured");
    setResponseStatus(event, 503);
    return "origin guard misconfigured";
  }

  const ts = String(nodeHeaders["x-nubia-ts"] ?? "");
  const sig = String(nodeHeaders["x-nubia-sig"] ?? "");

  let failure = "";
  if (!ts || !sig) {
    failure = "missing";
  } else if (Math.abs(Date.now() - Number(ts)) > 120_000) {
    failure = "stale";
  } else if (!(await signatureMatches(String(event.method ?? "GET"), target, ts, sig, secret))) {
    failure = "bad-sig";
  }

  if (failure) {
    setResponseHeader(event, "x-origin-guard", failure);
    setResponseHeader(event, "cache-control", "no-store");
    setResponseStatus(event, 403);
    return "forbidden";
  }
});
