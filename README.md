In 2026 the Antarctic ozone hole was bigger than North America, 39 years after the world agreed to phase out the chemicals behind it. How big and how deep the Antarctic ozone hole has been each southern spring since 1979, from NASA Ozone Watch: one row per year with the mean area of the hole over NASA's standard window, the mean minimum ozone, and the year's largest single-day area and lowest single-day ozone with their dates. Areas are in million square kilometres (million km²), ozone in Dobson units (DU). NASA has no data for 1995, which has its own row marked `no-data`.

The data are updated annually: a scheduled job checks NASA's files each month from October to March and rebuilds the table when they change. This version runs to the 2026 season.

## What stands out

The 2026 ozone hole was the largest since 2015. Averaged over NASA's 7 September to 13 October window it covered 24.92 million km², up from 18.71 million km² in 2025. That is the seventh largest of the 47 seasons NASA has measured since 1979; the six larger were 2006 (26.60, the largest), 1998, 2003, 2015 (25.64), 2008 and 2001.

The ten seasons from 2017 to 2026 averaged 20.60 million km², compared with 22.72 million km² for 2000 to 2009. Individual seasonal means since 2000 ranged from 9.34 million km² in 2019 to 26.60 million km² in 2006. These comparisons describe the observed areas; they do not establish a steady rate of recovery. NASA attributed the large 2026 hole partly to "an unusually powerful polar vortex" ([NASA, 2026 ozone hole report](https://web.archive.org/web/20261207022303/https://science.nasa.gov/earth/2026-ozone-hole/) (archived)). Area depends on both ozone-depleting substances and stratospheric weather.

## Stories from this data

- [If the ozone layer is healing, why is the hole still so big?](https://datahub.io/blog/ozone-hole-2026): The Antarctic ozone hole in 2026 was the biggest since 2015, about the size of North America and as big as in 2000, when the chemicals that cause it were near their peak. So is the ozone layer healing or not?

## Data

### data/ozone-hole.csv

One row per year, 1979 to 2026 (48 rows).

- `year`: the year of the southern spring season.
- `mean_area_mkm2`: ozone hole area, million km², averaged over the daily values from 7 September to 13 October. The ozone hole is the region south of 40°S where total-column ozone is below 220 DU.
- `mean_min_ozone_du`: the lowest total-column ozone measured south of 40°S each day, averaged over 21 September to 16 October, in DU.
- `max_daily_area_mkm2`, `max_daily_area_date`: the largest single-day area in the year and its date.
- `min_daily_ozone_du`, `min_daily_ozone_date`: the lowest single-day minimum ozone in the year and its date.
- `data_status`: `published` (all values in), `no-data` (1995: NASA has no data for the year) or `extremes-pending` (the seasonal means are out but NASA has not yet added the year to its Annual Records table; 2026 in this version). For 2026, NASA's season report gives the largest one-day extent as 27.1 million km² on 18 September; it will appear in the table when NASA adds 2026 to its Annual Records.

The two mean columns are NASA's two-decimal seasonal files. The single-day columns are NASA's Annual Records table, which gives areas to one decimal and ozone in whole DU. Nothing is recalculated.

## Coverage and caveats

- **Fixed windows.** NASA's seasonal means use fixed windows: 7 September to 13 October for the area and 21 September to 16 October for the minimum ozone. A season's single-day extremes can fall outside them: in 1983 the largest day was 17 October, and in 1982 the lowest ozone was on 2 November.
- **Instruments.** The record joins measurements from NASA's TOMS instruments and the later OMI and OMPS instruments into one series (NASA labels it "TOMS+OMI+OMPS"). NASA fills gaps in the satellite data from its MERRA, MERRA-2 and GEOS FP models for the area, but never for the minimum ozone; because missing values are not filled, a day's minimum can be estimated too high, especially near the polar night.
- **1995.** NASA publishes no values for 1995 (its files carry the missing marker -9999, and the Annual Records page says "There are no data for 1995"). The row is kept, with empty values, so the gap is visible.
- **Revisions.** NASA says its data "are subject to being updated at any point" and does not keep old versions. The refresh job picks up revised values; `archive/` holds the files this version was built from.
- **One monitor.** Other services, such as the Copernicus Atmosphere Monitoring Service (CAMS), compute the hole's area from their own analyses, regions and windows, so their numbers differ from NASA's. NOAA's balloon measurements at the South Pole are a different measure again. None of them is mixed in here.
- **Area is not chemistry.** The size of the hole depends on both ozone-depleting gases and the weather in the stratosphere in a given year. The table does not measure recovery on its own.

## Source and licence

Source: NASA Ozone Watch, NASA Goddard Space Flight Center, https://ozonewatch.gsfc.nasa.gov/. Files used: the seasonal ozone hole area (https://ozonewatch.gsfc.nasa.gov/meteorology/figures/ozone/to3area_0907-1013_toms+omi+omps.txt), the seasonal minimum ozone (https://ozonewatch.gsfc.nasa.gov/meteorology/figures/ozone/to3min_0921-1016_toms+omi+omps.txt) and the Annual Records table (https://ozonewatch.gsfc.nasa.gov/statistics/annual_data.html, text version https://ozonewatch.gsfc.nasa.gov/statistics/ytd_data.txt). Addresses and checksums are in `archive/PROVENANCE.md`; `scripts/fetch.mjs` downloads the files and `scripts/build.mjs` rebuilds the CSV.

Reuse: NASA-produced statistics, public domain in the United States unless otherwise noted. NASA's archived guidance gives a CC0 default for NASA-led mission data and notes that non-NASA data may have separate sponsoring-organization terms. Please credit NASA Ozone Watch, https://ozonewatch.gsfc.nasa.gov/. This CSV reformats NASA's published statistics and is not a NASA product. NASA's Earthdata data-use guidance (https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance) says: "Unless the content is marked with a use restriction or license, data provided from a NASA-led mission are licensed as Creative Commons Zero (CC0). While there are no restrictions on the use of these data, data users are very strongly urged to cite the data used in their work products." Ozone Watch asks: "Please credit all material to 'NASA Ozone Watch' unless otherwise noted."
