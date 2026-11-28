# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/btwyn/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/btwyn/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

The Friday Ledger — a Black Friday and Cyber Monday deal finder listing 24 real deals our agent found and price-checked on 28 November 2026 at Amazon, Best Buy, Target and Walmart: AirPods Pro 3, Sony XM6, LG OLED TVs, a Switch 2 bundle, Dyson, KitchenAid, LEGO and more. Every card shows the product, store, sale price, usual price, discount, a verdict (New low / Strong deal / Good deal / Routine sale), the store link, when the price was checked and where it was read. Search and filters by category, store and discount work, with sorting by biggest discount, biggest saving, lowest price or best verdict, and a page for each deal. The site is plain static files under `app/` — no network requests, nothing fetched at run time.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=21n99dhw&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
