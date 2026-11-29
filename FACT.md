# Fact check: antarctic-ozone-hole

Verified numerical comparisons and diagnostic calculations: the 2026 mean ozone hole area (7 September to 13 October) was 24.92 million km², up from 18.71 in 2025; the largest since 2015 (25.64); seventh largest of 47 measured seasons since 1979; the six larger were 2006 (26.60, the largest), 1998, 2003, 2015, 2008 and 2001. The ten seasons 2017-2026 averaged 20.60 million km², against 22.72 for 2000-2009. Diagnostic only: a least-squares line over 2000-2026 falls by 0.68 million km² a decade. Single years since 2000 range from 9.34 (2019) to 26.60 (2006).

Also in README: 48 rows, 1979-2026; 1995 is the only `no-data` row; 2026 is `extremes-pending`.

Recompute (run in the dataset root):

```sh
node -e 'const fs=require("fs");const L=fs.readFileSync("data/ozone-hole.csv","utf8").trim().split("\n");const H=L[0].split(",");const R=L.slice(1).map(l=>Object.fromEntries(l.split(",").map((v,i)=>[H[i],v]))); const A=R.filter(r=>r.mean_area_mkm2!=="").map(r=>({y:+r.year,a:+r.mean_area_mkm2,o:+r.mean_min_ozone_du}));const g=y=>A.find(r=>r.y===y); const rank=[...A].sort((p,q)=>q.a-p.a);const since=y=>A.filter(r=>r.y>y&&r.y<2026).every(r=>r.a<g(2026).a); const mean=(a,b)=>{const s=A.filter(r=>r.y>=a&&r.y<=b);return [s.length,(s.reduce((t,r)=>t+r.a,0)/s.length).toFixed(2)]}; const fit=(a,b)=>{const s=A.filter(r=>r.y>=a&&r.y<=b);const mx=s.reduce((t,r)=>t+r.y,0)/s.length,ma=s.reduce((t,r)=>t+r.a,0)/s.length;return (10*s.reduce((t,r)=>t+(r.y-mx)*(r.a-ma),0)/s.reduce((t,r)=>t+(r.y-mx)**2,0)).toFixed(2)}; const s00=A.filter(r=>r.y>=2000); console.log({rows:R.length,measured_seasons:A.length,no_data:R.filter(r=>r.data_status==="no-data").map(r=>r.year),extremes_pending:R.filter(r=>r.data_status==="extremes-pending").map(r=>r.year), area2026:g(2026).a,area2025:g(2025).a,change:(g(2026).a-g(2025).a).toFixed(2),rank2026:rank.findIndex(r=>r.y===2026)+1,larger_than_2026:rank.slice(0,rank.findIndex(r=>r.y===2026)).map(r=>r.y+":"+r.a).join(" "), largest_since_2015:since(2015),area2015:g(2015).a,record:rank[0].y+":"+rank[0].a, avg_2000_2009:mean(2000,2009),avg_2017_2026:mean(2017,2026),slope_2000_2026_per_decade:fit(2000,2026),slope_2001_2026_per_decade:fit(2001,2026), min_since_2000:[...s00].sort((p,q)=>p.a-q.a)[0],max_since_2000:[...s00].sort((p,q)=>q.a-p.a)[0], minO3_2026:g(2026).o,lowest_minO3:[...A].sort((p,q)=>p.o-q.o).slice(0,2).map(r=>r.y+":"+r.o).join(" "), max_daily_2025:R.find(r=>r.year==="2025").max_daily_area_mkm2+" on "+R.find(r=>r.year==="2025").max_daily_area_date, largest_daily:[...R].filter(r=>r.max_daily_area_mkm2).sort((p,q)=>q.max_daily_area_mkm2-p.max_daily_area_mkm2)[0].year}); '
```

Output:

```
{
  rows: 48,
  measured_seasons: 47,
  no_data: [ '1995' ],
  extremes_pending: [ '2026' ],
  area2026: 24.92,
  area2025: 18.71,
  change: '6.21',
  rank2026: 7,
  larger_than_2026: '2006:26.6 1998:25.89 2003:25.77 2015:25.64 2008:25.15 2001:25.02',
  largest_since_2015: true,
  area2015: 25.64,
  record: '2006:26.6',
  avg_2000_2009: [ 10, '22.72' ],
  avg_2017_2026: [ 10, '20.60' ],
  slope_2000_2026_per_decade: '-0.68',
  slope_2001_2026_per_decade: '-0.46',
  min_since_2000: { y: 2019, a: 9.34, o: 167.04 },
  max_since_2000: { y: 2006, a: 26.6, o: 98.38 },
  minO3_2026: 123.15,
  lowest_minO3: '1994:92.35 2006:98.38',
  max_daily_2025: '22.9 on 2025-09-09',
  largest_daily: '2000'
}
```

Notes for the checker:

- The fitted slope depends on the start year: -0.68 million km² per decade for 2000-2026 and -0.46 for 2001-2026. These are descriptive fits, not established rates of recovery; headline copy uses explicitly dated ten-year averages.
- Sources of numbers not in the CSV: 2026 one-day maximum 27.1 million km² on 18 September and the "unusually powerful polar vortex" quote are in `archive/nasa-2026-ozone-hole-report.html` (https://science.nasa.gov/earth/2026-ozone-hole/). Definitions (220 DU, south of 40°S) are in `archive/meteorology-SH.html`. "There are no data for 1995" is in `archive/annual_data.html`.
- `scripts/build.mjs` cross-checks the two-decimal seasonal means against NASA's one-decimal `annual_data.txt` for all 46 years it lists (within 0.05).
- Licence quote: https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance, section "Licensing and Copyright" (archived as `archive/data-use-guidance.html`).
