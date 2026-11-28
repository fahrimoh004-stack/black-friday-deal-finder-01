# Black Friday Deal Finder 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/fahrimoh004-stack/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/fahrimoh004-stack/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Node](https://img.shields.io/badge/node-%3E%3D22.18-green)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A static Black Friday and Cyber Monday deal finder: **97 real deals**, each
with its product, store, store link, sale price, usual price, discount code
where one applies, and the time the price was checked — searchable and
filterable by category, store and discount, with an honest signal that says
whether each deal is really a deal.

## What it is

- **97 deals** across 9 categories (Developer Tools, AI Tools, Productivity,
  Audio, TVs & Home Cinema, Laptops & Computing, Gaming, Home & Kitchen,
  Fashion & Fitness) from **80 stores**, totalling **$9,091** in savings.
- **39 REAL DEALs** at 50% off or more.
- Every deal was found and checked by the maker on **28 November 2026**,
  after this competition opened. Prices come from live sources read that day:
  the curated "Awesome Black Friday / Cyber Monday Deals 2026" list on
  GitHub, the StealProfit Friday Steal Sheet, TradingView/Benzinga's Black
  Friday tech deals, BeeBulletin's electronics deals, and the Yahoo Shopping
  Black Friday roundup. Each deal page names its source.
- **Verdict signal:** 50%+ off = REAL DEAL, 30–49% = Good deal, under 30% =
  Small cut — so a modest markdown is labelled honestly instead of being
  dressed up as a bargain.
- Search, category chips, store filter, discount filter (30/50/70%+) and
  sorting (biggest discount, biggest saving, lowest price, A–Z). Filter state
  lives in the URL hash, so any view is a link.
- Static files only: `app/` runs in any browser with no network request and
  no build step. Serve it with `node serve.ts` and open
  http://localhost:8080.

## How it is built

- `main.ts` (Node 22, standard library only) copies `app/` and
  `screenshots/` to `/output` and writes `/output/dossier.json` with
  `buildDossier` from `vendor/makefun-frontend.ts` (the kit's copy, unchanged).
- `app/data.js` holds the deals; `app/views.js` renders list and detail
  pages; `app/main.js` routes on the URL hash and wires the filters.

## Entry

Built for the make.fun bounty
[Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).
