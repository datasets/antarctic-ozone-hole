// Build data/ozone-hole.csv from the NASA Ozone Watch files in archive/.
//   node scripts/build.mjs        (no dependencies; Node 18+)
//
// One row per year from 1979. Seasonal means come from the two-decimal seasonal
// files; the annual extremes (maximum daily hole area, minimum daily ozone, with
// dates) come from NASA's Annual Records table (ytd_data.txt). annual_data.txt,
// the same seasonal means rounded to one decimal, is used only as a cross-check.
// The build fails if the files disagree or the layout changes.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(ROOT, "archive", f), "utf8");
const fail = (m) => { throw new Error(m); };

// Seasonal file: header lines, then "Year Data Minumum Maximum"; -9999 = missing.
function seasonal(file, nameRe, rangeRe) {
  const txt = read(file);
  if (!nameRe.test(txt)) fail(`${file}: unexpected name line`);
  if (!rangeRe.test(txt)) fail(`${file}: unexpected date range`);
  if (!/Source: TOMS\+OMI\+OMPS/.test(txt)) fail(`${file}: unexpected source line`);
  if (!/Missing: -9999/.test(txt)) fail(`${file}: unexpected missing marker`);
  const out = new Map();
  for (const line of txt.split("\n")) {
    const m = line.match(/^(\d{4})\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s*$/);
    if (!m) continue;
    const v = Number(m[2]);
    out.set(Number(m[1]), v <= -9999 ? null : m[2]);
  }
  if (out.size < 40) fail(`${file}: only ${out.size} year rows`);
  return out;
}

const area = seasonal("to3area_0907-1013_toms+omi+omps.txt", /Name: SH ozone hole area/, /Date Range: 0907 to 1013/);
const minO3 = seasonal("to3min_0921-1016_toms+omi+omps.txt", /Name: SH minimum ozone/, /Date Range: 0921 to 1016/);

// Annual Records: "Year MMDD value MMDD value" (the header says YYMM but the values are month and day).
const ytdTxt = read("ytd_data.txt");
if (!/Maximum of daily ozone hole area/.test(ytdTxt) || !/Minimum of daily minimum ozone/.test(ytdTxt)) fail("ytd_data.txt: unexpected header");
const ytd = new Map();
for (const line of ytdTxt.split("\n")) {
  const m = line.match(/^(\d{4})\s+(\d{4})\s+([\d.]+)\s+(\d{4})\s+([\d.]+)\s*$/);
  if (!m) continue;
  const y = Number(m[1]);
  const date = (md) => {
    const d = `${y}-${md.slice(0, 2)}-${md.slice(2)}`;
    if (Number.isNaN(Date.parse(d)) || new Date(d).toISOString().slice(0, 10) !== d) fail(`ytd_data.txt: bad date ${md} for ${y}`);
    return d;
  };
  ytd.set(y, { maxArea: m[3], maxAreaDate: date(m[2]), minO3: Number(m[5]).toString(), minO3Date: date(m[4]) });
}

// Cross-check: annual_data.txt (1 decimal) against the 2-decimal seasonal means.
const annTxt = read("annual_data.txt");
if (!/Ozone hole area mean \(07 September -- 13 October\)/.test(annTxt) || !/Minimum ozone \(21 September -- 16 October\)/.test(annTxt)) fail("annual_data.txt: unexpected header");
let checked = 0;
for (const line of annTxt.split("\n")) {
  const m = line.match(/^(\d{4})\s+([\d.]+)\s+([\d.]+)\s*$/);
  if (!m) continue;
  const y = Number(m[1]);
  for (const [series, v, name] of [[area, m[2], "area"], [minO3, m[3], "minimum ozone"]]) {
    const s = series.get(y);
    if (s == null || Math.abs(Number(s) - Number(v)) > 0.051) fail(`annual_data.txt ${y} ${name} ${v} disagrees with seasonal file (${s})`);
  }
  checked++;
}
if (checked < 40) fail(`annual_data.txt: only ${checked} rows`);

const years = [...new Set([...area.keys(), ...minO3.keys()])].sort((a, b) => a - b);
for (let y = years[0]; y <= years.at(-1); y++) if (!years.includes(y)) fail(`year ${y} missing from seasonal files`);
for (const y of ytd.keys()) if (!years.includes(y)) fail(`ytd_data.txt year ${y} not in seasonal files`);

const rows = [["year", "mean_area_mkm2", "mean_min_ozone_du", "max_daily_area_mkm2", "max_daily_area_date", "min_daily_ozone_du", "min_daily_ozone_date", "data_status"]];
for (const y of years) {
  const a = area.get(y) ?? null, o = minO3.get(y) ?? null, x = ytd.get(y);
  let status;
  if (a == null && o == null) {
    if (x) fail(`${y}: annual record but no seasonal means`);
    status = "no-data";
  } else if (a != null && o != null) {
    status = x ? "published" : "extremes-pending";
  } else fail(`${y}: one seasonal mean missing`);
  rows.push([y, a ?? "", o ?? "", x?.maxArea ?? "", x?.maxAreaDate ?? "", x?.minO3 ?? "", x?.minO3Date ?? "", status]);
}
writeFileSync(join(ROOT, "data", "ozone-hole.csv"), rows.map((r) => r.join(",")).join("\n") + "\n");
console.log(`data/ozone-hole.csv: ${rows.length - 1} rows (${years[0]}-${years.at(-1)}); annual_data.txt cross-check ${checked} years OK`);
