# Provenance

Retrieved 2026-11-29 by `scripts/fetch.mjs` with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`, 1.5 seconds between requests. The refresh job rewrites `archive/sources.json` with the URL, size and sha256 of each file on every run; the table below is this first version.

Note: macOS `curl` (LibreSSL) fails the TLS handshake with ozonewatch.gsfc.nasa.gov; Node's `fetch` (OpenSSL) works. Use Node or an OpenSSL `curl` to re-fetch.

## Files

Data files (the build reads these; the refresh fails if any is unavailable):

- `to3area_0907-1013_toms+omi+omps.txt`: "SH ozone hole area", million km², date range 0907 to 1013, source TOMS+OMI+OMPS, missing marker -9999. Column `Data` is the mean over the window (used); `Minumum` and `Maximum` (sic) are the smallest and largest daily values in the window (not used).
- `to3min_0921-1016_toms+omi+omps.txt`: "SH minimum ozone", DU, date range 0921 to 1016, same layout.
- `ytd_data.txt`: the text version of the Annual Records table on `annual_data.html`: "Maximum of daily ozone hole area" and "Minimum of daily minimum ozone" for each year, with dates. The date column is headed `(YYMM)` but holds month and day (MMDD), as the HTML table confirms (for example 1979: "17 September").
- `annual_data.txt`: the seasonal means rounded to one decimal (the second table on `annual_data.html`). Used only to cross-check the two-decimal files; `scripts/build.mjs` stops if any year differs by more than 0.05.

Provenance pages (kept from the last successful fetch if a refresh cannot reach them):

- `annual_data.html`: Annual Records page. It states: "There are no data for 1995."
- `meteorology-SH.html`: definitions. "The ozone hole area is determined from total ozone satellite measurements. It is defined to be that region of ozone values below 220 Dobson Units (DU) located south of 40°S." and "The minimum ozone is found from total ozone satellite measurements south of 40°S. No interpolation of missing values is performed. This means that the actual minimum value on a day may be estimated too high, especially in the polar night region."
- `disclaimers.html`: Ozone Watch disclaimers, including "All of the data available within this site are subject to being updated at any point", that interpolated values "are only used for visualization and for calculating the ozone hole area. They are never used in quantities such as minimum ozone", and the credit line.
- `data-use-guidance.html`: NASA Earthdata data-use guidance (licence, below).
- `nasa-2026-ozone-hole-report.html`: NASA's report on the 2026 season, https://science.nasa.gov/earth/2026-ozone-hole/, saved once on 2026-11-29 (not re-fetched by the refresh). Source for the 2026 one-day maximum (27.1 million km² on 18 September) and the polar-vortex quote in the README.

| File | URL | Bytes | sha256 |
|---|---|---|---|
| `to3area_0907-1013_toms+omi+omps.txt` | https://ozonewatch.gsfc.nasa.gov/meteorology/figures/ozone/to3area_0907-1013_toms+omi+omps.txt | 1823 | `ac74f229c58cb9ad3bbea7b525f15d107f3679ebcdbec15b0cb5676554f7b8b1` |
| `to3min_0921-1016_toms+omi+omps.txt` | https://ozonewatch.gsfc.nasa.gov/meteorology/figures/ozone/to3min_0921-1016_toms+omi+omps.txt | 1812 | `526c16af65865722731d2b37597e586ac4943d7335e23b30c09db3de622eac40` |
| `ytd_data.txt` | https://ozonewatch.gsfc.nasa.gov/statistics/ytd_data.txt | 2491 | `8937457b716327fbb813b540e965d8f8b1501b684517753ee4ec8f417d4298f0` |
| `annual_data.txt` | https://ozonewatch.gsfc.nasa.gov/statistics/annual_data.txt | 1890 | `bdbd12e5a9c6add8321947dca7be710162fdf99b8a5c43540c8b83d6bf929679` |
| `annual_data.html` | https://ozonewatch.gsfc.nasa.gov/statistics/annual_data.html | 64610 | `15180646eddb3827ac1c8fa55dc09a5da275096c056e6e3f586865015536492e` |
| `meteorology-SH.html` | https://ozonewatch.gsfc.nasa.gov/meteorology/SH.html | 46431 | `0656195593095072df46aa3b33117407a6c4accd2d3999c2a593cc284c632f96` |
| `disclaimers.html` | https://ozonewatch.gsfc.nasa.gov/disclaimers.html | 6692 | `7eda48a08d2bbd060d63906e54286765d1c161d7f671a3e6d179f028a45c6f79` |
| `data-use-guidance.html` | https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance | 140719 | `10b45ccd1242310b7890b8238fb0fdda6956924ba799da5cfac4cdd6e1c33b8e` |
| `nasa-2026-ozone-hole-report.html` | https://science.nasa.gov/earth/2026-ozone-hole/ | 299455 | `d13cc934257552838f9182f6ab0bcdc7cb97a80b86adb5d1130d2fb278459535` |

The Earthdata page changes its markup between fetches, so its checksum varies; the refresh job commits only when `data/` or the `.txt` files change.

## Licence

From NASA Earthdata's data-use guidance, https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance, section "Licensing and Copyright" (quoted verbatim):

> Unless the content is marked with a use restriction or license, data provided from a NASA-led mission are licensed as Creative Commons Zero (CC0). While there are no restrictions on the use of these data, data users are very strongly urged to cite the data used in their work products.

From the Ozone Watch footer (every page, archived in `disclaimers.html`):

> Please credit all material to "NASA Ozone Watch" unless otherwise noted.

The Ozone Watch files carry no use restriction or licence of their own. They are NASA Goddard statistics derived from satellite measurements (TOMS, OMI, OMPS) and NASA GMAO model fields, and are factual data produced by a US federal agency in any case. Licence id used: `other-pd`, describing the NASA-produced statistical compilation as public domain in the United States; this does not assign a licence to all underlying partner-instrument products. The requested credit is given in the README. The CSV is a reformatting of NASA's files and is not presented as a NASA product.

## Not included

The Copernicus Atmosphere Monitoring Service (CAMS) publishes its own daily ozone-hole area from its atmospheric analysis, with a different method and region. It is not mixed in or included; see https://atmosphere.copernicus.eu/monitoring-ozone-layer.
