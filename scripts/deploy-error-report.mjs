import { randomBytes } from "node:crypto";
import { mkdir, readFile, readdir, stat, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";

const [input, stage] = process.argv.slice(2);
if (!input || !stage) throw new Error("Usage: deploy-error-report.mjs <log-file> <stage>");
const directory = process.env.DEPLOY_ERROR_DIR || "/var/lib/rebocap-deploy-errors";
const base = (process.env.DEPLOY_ERROR_BASE_URL || "https://doc.rebocap.com/_deploy-errors").replace(/\/$/, "");
if (!base.startsWith("https://")) throw new Error("DEPLOY_ERROR_BASE_URL must use HTTPS");
await mkdir(directory, { recursive: true, mode: 0o750 });
let output = await readFile(input, "utf8");
// Mask configured secrets before writing anything into the web-readable directory.
for (const [key, value] of Object.entries(process.env)) {
  if (/(SECRET|TOKEN|PASSWORD|PASSWD|CREDENTIAL|ACCESS_KEY|API_KEY|AUTH|WEBHOOK|PRIVATE_KEY)/i.test(key) && value && value.length >= 4) {
    output = output.split(value).join("[REDACTED]");
  }
}
output = output.replace(/(https?:\/\/)[^\s/@]+:[^\s/@]+@/gi, "$1[REDACTED]@");
output = output.replace(/((?:access[_-]?key|secret|token|password|authorization)\s*[=:]\s*)[^\s,;]+/gi, "$1[REDACTED]");
const maxChars = 2 * 1024 * 1024;
if (output.length > maxChars) output = "[Earlier output truncated]\n" + output.slice(-maxChars);
const name = randomBytes(32).toString("hex") + ".txt";
await writeFile(join(directory, name), `阶段: ${stage}\n时间: ${new Date().toISOString()}\n\n${output}`, { mode: 0o640, flag: "wx" });
const files = await Promise.all((await readdir(directory)).filter(n => /^[0-9a-f]{64}\.txt$/.test(n)).map(async n => ({ name: n, time: (await stat(join(directory, n))).mtimeMs })));
files.sort((a, b) => b.time - a.time || b.name.localeCompare(a.name));
await Promise.all(files.slice(10).map(f => unlink(join(directory, f.name))));
const link = `${base}/${name}`;
if (!process.env.FEISHU_WEBHOOK) throw new Error("FEISHU_WEBHOOK is not configured; report saved without notification");
const res = await fetch(process.env.FEISHU_WEBHOOK, {
  method: "POST", headers: { "content-type": "application/json" },
  body: JSON.stringify({ msg_type: "text", content: { text: `文档后台服务 ❌ 编译或检查失败：${stage}\n错误详情（仅保留最近 10 份，请勿转发）：${link}` } }),
  signal: AbortSignal.timeout(10000),
});
if (!res.ok) throw new Error(`Feishu notification failed: HTTP ${res.status}`);
const result = await res.json();
if (result.code !== undefined && result.code !== 0) throw new Error(`Feishu notification failed: code ${result.code}`);
