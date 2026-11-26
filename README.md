# China in Figures — National Statistics Portal

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/jinglue25/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/jinglue25/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A responsive, independent national statistics portal presenting China’s supplied official figures in five sections: Overview, Population, Economy, Regions, and Indicators explorer. Explore locally generated SVG charts, sort the ten leading regional economies by name, GDP or growth, and search indicators to inspect their available annual values. Every figure identifies its year and NBS source; derived observations and rounding limitations are noted. The site uses plain HTML, CSS and JavaScript with hash-based navigation, no external libraries, and no network requests.

## Run it

Serve `app/` with any static server. For example, from the repository root:

```sh
python3 -m http.server 8000 --directory app
```

Open `http://localhost:8000` in a browser. All five routes work under the same static entry point.

The packaging entry point is `main.ts`. It copies `app/` and optional `screenshots/` into `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` with the supplied vendor helper. The required `vendor/makefun-frontend.ts` is provided separately and is not included here.
