// 让所有请求都经过 _worker.js。
// 否则 Nuxt 预渲染出的静态 HTML（比如 /index.html）会由 Pages 的静态层直接返回，
// 绕过 server/middleware/0.origin-guard.ts 的签名校验。
import { existsSync, writeFileSync } from "node:fs";

const OUT = "dist/_routes.json";

if (!existsSync("dist")) {
  console.log("[fix-routes] dist/ 不存在，跳过");
  process.exit(0);
}

writeFileSync(OUT, JSON.stringify({ version: 1, include: ["/*"], exclude: [] }, null, 2) + "\n");
console.log("[fix-routes] dist/_routes.json -> include: ['/*']，静态资源也走 Worker");
