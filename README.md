# DealHunt — Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/gustzy2000-dev/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/gustzy2000-dev/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static deal finder for Black Friday & Cyber Monday 2026 shoppers. It lists
23 real deals — each with its product, store, store link, sale price, usual
price, discount and the time its price was checked — with live search, filters
by category, store and minimum discount, and sorting by biggest discount,
lowest price or store.

Every price was checked on Nov 28, 2026 against a named deals source, shown
on each card. Discounts are computed from the sale and usual prices at the
same store, and each deal carries an honest verdict: REAL DEAL (30%+ off),
GOOD DEAL (15–29% off) or WEAK DEAL (under 15% off).

## Run it

```sh
node serve.ts --port 8123
# open http://127.0.0.1:8123/
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/dossier.json from app/ and screenshots/
```

Built for the [Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun.
