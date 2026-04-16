#!/usr/bin/env node
/**
 * Sends a project summary to Mem via the Mem It API (v2).
 * Docs: https://docs.mem.ai/guides/get-started/quickstart
 *
 * Usage:
 *   node scripts/mem-synopsis.mjs path/to/summary.md
 *   cat summary.md | node scripts/mem-synopsis.mjs
 *
 * Requires MEM_API_KEY (from environment or .env.local — never commit keys).
 */

import fs from "fs";
import path from "path";
import process from "process";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

function loadEnvLocal() {
  const envPath = path.join(REPO_ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return;
  const text = fs.readFileSync(envPath, "utf8");
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}

function readInput() {
  const argPath = process.argv[2];
  if (argPath) {
    const resolved = path.isAbsolute(argPath)
      ? argPath
      : path.join(process.cwd(), argPath);
    if (!fs.existsSync(resolved)) {
      console.error(`mem-synopsis: file not found: ${resolved}`);
      process.exit(2);
    }
    return fs.readFileSync(resolved, "utf8");
  }
  try {
    return fs.readFileSync(0, "utf8");
  } catch {
    console.error(
      "mem-synopsis: provide a file path or pipe markdown on stdin",
    );
    process.exit(2);
  }
}

async function main() {
  loadEnvLocal();
  const apiKey = process.env.MEM_API_KEY;
  if (!apiKey) {
    console.error(
      "mem-synopsis: MEM_API_KEY is not set. Add it to .env.local (gitignored) or export it in your shell.",
    );
    process.exit(1);
  }

  const input = readInput().trim();
  if (!input) {
    console.error("mem-synopsis: input is empty");
    process.exit(2);
  }

  const instructions =
    process.env.MEM_IT_INSTRUCTIONS ||
    "Save as a project knowledge entry for Qwoted Learn: preserve dates, decisions, links, and open questions. Tag mentally as engineering / Qwoted.";

  const url = "https://api.mem.ai/v2/mem-it";
  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ input, instructions }),
    });
  } catch (err) {
    console.error("mem-synopsis: network error", err?.message || err);
    process.exit(1);
  }

  const bodyText = await res.text();
  let bodyJson;
  try {
    bodyJson = JSON.parse(bodyText);
  } catch {
    bodyJson = { raw: bodyText };
  }

  if (!res.ok) {
    console.error(
      "mem-synopsis: Mem API error",
      JSON.stringify({
        status: res.status,
        statusText: res.statusText,
        body: redactSecrets(bodyJson),
      }),
    );
    process.exit(1);
  }

  console.log(
    "mem-synopsis: submitted to Mem",
    JSON.stringify(redactSecrets(bodyJson)),
  );
}

function redactSecrets(obj) {
  if (obj == null || typeof obj !== "object") return obj;
  const out = Array.isArray(obj) ? [] : {};
  for (const [k, v] of Object.entries(obj)) {
    if (/key|token|secret|authorization|bearer/i.test(k)) {
      out[k] = "[REDACTED]";
    } else if (v && typeof v === "object") {
      out[k] = redactSecrets(v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

main();
