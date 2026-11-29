// Download NASA Ozone Watch's Antarctic ozone-hole statistics into archive/, unchanged.
//   node scripts/fetch.mjs        (no dependencies; Node 18+)
//
// Data files (required; the build reads these):
//   to3area_0907-1013_toms+omi+omps.txt  mean ozone hole area, 7 Sep to 13 Oct, by year (2 decimals)
//   to3min_0921-1016_toms+omi+omps.txt   mean of daily minimum ozone, 21 Sep to 16 Oct, by year (2 decimals)
//   ytd_data.txt                         annual records: maximum daily hole area and minimum daily ozone, with dates
//   annual_data.txt                      the seasonal means rounded to 1 decimal (used only as a cross-check)
//
// Provenance pages (optional; kept from the last successful fetch if they fail):
//   annual_data.html   the "Annual Records" page the two .txt tables print from
//   meteorology-SH.html  Ozone Watch meteorology page with the definitions (220 DU, south of 40°S)
//   disclaimers.html   Ozone Watch disclaimers and credit line ("NASA Ozone Watch")
//   data-use-guidance.html  NASA Earthdata data-use guidance (CC0 statement)
//
// Then writes archive/sources.json (URL, bytes, sha256, retrieval date).
// Requests carry an identified User-Agent with a project contact; no personal details.

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const OW = "https://ozonewatch.gsfc.nasa.gov";
const FILES = [
  { name: "to3area_0907-1013_toms+omi+omps.txt", url: `${OW}/meteorology/figures/ozone/to3area_0907-1013_toms+omi+omps.txt`, required: true, expect: /SH ozone hole area/ },
  { name: "to3min_0921-1016_toms+omi+omps.txt", url: `${OW}/meteorology/figures/ozone/to3min_0921-1016_toms+omi+omps.txt`, required: true, expect: /SH minimum ozone/ },
  { name: "ytd_data.txt", url: `${OW}/statistics/ytd_data.txt`, required: true, expect: /Maximum of daily ozone hole area/ },
  { name: "annual_data.txt", url: `${OW}/statistics/annual_data.txt`, required: true, expect: /Ozone hole area mean/ },
  { name: "annual_data.html", url: `${OW}/statistics/annual_data.html`, required: false, expect: /Annual Records/ },
  { name: "meteorology-SH.html", url: `${OW}/meteorology/SH.html`, required: false, expect: /south of 40/ },
  { name: "disclaimers.html", url: `${OW}/disclaimers.html`, required: false, expect: /NASA Ozone Watch/ },
  { name: "data-use-guidance.html", url: "https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance", required: false, expect: /Creative Commons Zero/ },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const prev = existsSync(join(ARCHIVE, "sources.json")) ? JSON.parse(readFileSync(join(ARCHIVE, "sources.json"), "utf8")) : { files: [] };
const out = { retrieved: new Date().toISOString().slice(0, 10), userAgent: UA, files: [] };

for (const f of FILES) {
  let buf;
  try {
    const res = await fetch(f.url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(120000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    buf = Buffer.from(await res.arrayBuffer());
    if (!f.expect.test(buf.toString("utf8"))) throw new Error("unexpected content");
  } catch (e) {
    if (f.required) throw new Error(`${f.name}: ${e.message}`);
    const old = prev.files.find((p) => p.name === f.name);
    console.log(`${f.name}  fetch failed (${e.message}); keeping archived copy`);
    if (old) out.files.push(old);
    await sleep(1500);
    continue;
  }
  writeFileSync(join(ARCHIVE, f.name), buf);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  out.files.push({ name: f.name, url: f.url, bytes: buf.length, sha256, retrieved: out.retrieved });
  console.log(`${f.name}  ${buf.length} bytes  sha256 ${sha256}`);
  await sleep(1500);
}
writeFileSync(join(ARCHIVE, "sources.json"), JSON.stringify(out, null, 2) + "\n");
