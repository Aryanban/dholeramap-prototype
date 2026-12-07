# DholeraMap showcase

A working prototype shell of [DholeraMap](https://dholeramap.com), land due diligence for Dholera SIR, Gujarat.

DholeraMap lets a land buyer type a village and survey number and see the plot's final plot number, town plan, zoning, road width, usable area, owner, NA status and court cases in one report. This repository shows the product flow end to end on **synthetic demo data**. It holds no real land records, maps, map tiles, satellite imagery, scrapers, record-matching logic, AI prompts or databases.

- **Live product:** https://dholeramap.com
- **Licence:** all rights reserved, viewing only. See [LICENSE](LICENSE).

## Problem and who pays

About 99% of Dholera land buyers live outside Dholera. A plot's facts sit in separate offices and paper files, and the old survey number does not match the new final plot number on the town plan. Buyers rely on the seller's broker.

| Who pays | What for |
|---|---|
| Buyers and NRIs | Investor Pro plan, single plot reports, brokerage on verified plots |
| Brokers and dealers | Dealer Pro plan |
| Developers and banks | Paid verification audits (production only) |

## Features in this shell

- Search by village and survey number.
- Plot report with plot, zoning and road details.
- Owner, NA status and court cases locked behind a plan.
- Demo checkout for three plans. No payment is taken.

Demo villages: **Alpha, Bravo, Charlie**, surveys **1 to 40**.

## Architecture

```mermaid
flowchart LR
  U[Browser] --> P[Next.js pages<br/>/, /plot/:id, /pricing]
  P --> A1[GET /api/search]
  P --> A2[GET /api/plot/:id]
  P --> A3[POST, DELETE /api/checkout]
  A1 --> D[(lib/demo-data.ts<br/>seeded, in memory)]
  A2 --> D
  A2 --> C{{cookie: demo_plan}}
  A3 --> C
```

In production, `lib/demo-data.ts` is replaced by DholeraMap's own data services, payments and AI-assisted verification. Those are not part of this repository.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript 5 |
| Backend | Next.js route handlers (Node runtime) |
| State | HTTP-only cookie for the chosen plan |
| Data | Seeded synthetic dataset in memory |
| Hosting | Vercel |

## Data model

```ts
type Plot = {
  id: string;            // "alpha-12"
  village: string;       // "Alpha"
  survey: number;        // 12
  finalPlot: string;     // "A-112"
  scheme: string;        // "Demo TP 1"
  areaM2: number;
  roadM: number;
  zone: string;
  owner: string;         // locked on the free plan
  naStatus: "Converted" | "Pending" | "Agricultural"; // locked
  courtCases: number;    // locked
};
```

Usable area is shown at a flat demo rate of 60% of plot area.

## API

| Method | Path | Returns |
|---|---|---|
| GET | `/api/search?village=Alpha&survey=12` | `{ id }`, or 400 / 404 with `{ error }` |
| GET | `/api/plot/alpha-12` | `{ plan, plot, locked, records? }`. `records` appears only on a paid plan |
| POST | `/api/checkout` with `{ "plan": "investor" }` | `{ ok, orderId, plan }` and sets the `demo_plan` cookie |
| DELETE | `/api/checkout` | Resets to the free plan |

Plans: `free`, `investor` (₹900 a month), `dealer` (₹1,800 a month).

## Setup

Requires Node 20 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build:

```bash
npm run build
npm start
```

No environment variables are needed.

## Deploy

Import the repository in Vercel and deploy with the default Next.js settings. No environment variables are needed.

## Project structure

```
app/
  page.tsx               search page
  search-hero.tsx        search form (client)
  plot/[id]/page.tsx     plot report
  pricing/               plans and demo checkout
  api/search/            search endpoint
  api/plot/[id]/         plot endpoint
  api/checkout/          demo checkout endpoint
lib/
  demo-data.ts           synthetic dataset and plans
  plan.ts                reads the plan cookie
```
