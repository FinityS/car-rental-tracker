# Car Rental Tracker

A personal dashboard for managing car rentals, payments, tolls, and tickets. The main workflow turns toll-provider CSV exports into charges that can be reconciled with rental periods, leaving unmatched transactions for review.

[Interactive walkthrough](https://rental-tracker-showcase.returnoffinity.chatgpt.site) — a separate example with fictional data illustrating the workflow, not a deployment of this repository.

## Features

- Record rentals, payments, and outstanding balances.
- Import toll CSV exports and match charges by transaction time.
- Review unmatched tolls and link them when an applicable rental is added.
- Track tickets and review archived rentals.
- View revenue and expenses on a dashboard.

Built for my own rental tracking with AI assistance (Antigravity and Gemini Pro).

## Architecture

Next.js App Router and React render the interface. Server actions handle reads and writes through Prisma and PostgreSQL. The Papa Parse CSV parser normalizes debits and credits, falls back to the entry plaza when necessary, and excludes payment rows. Imports check for existing transaction IDs before inserting records.

Stack: Next.js 16, React 19, Prisma 5, PostgreSQL, Papa Parse, and Tailwind CSS.

## Run locally

Use Node.js 22 or newer and an empty PostgreSQL database dedicated to development.

```bash
git clone https://github.com/FinityS/car-rental-tracker.git
cd car-rental-tracker
```

Create a `.env` file in the project root:

```dotenv
STORAGE_DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/rental_tracker"
STORAGE_DATABASE_URL_UNPOOLED="postgresql://USER:PASSWORD@localhost:5432/rental_tracker"
```

```bash
npm ci
npx prisma db push
npm run dev
```

Open [localhost:3000](http://localhost:3000). Both database URLs can be the same for a local database without pooling. For hosted providers, use the direct connection URL for `STORAGE_DATABASE_URL_UNPOOLED`. Use `prisma db push` only with the empty development database for this setup.

## Quality checks

```bash
node test_parser.js
npm run lint
npm run build
```

The CSV smoke check runs the real parser against [a synthetic fixture](fixtures/synthetic-tolls.csv) and verifies debits, credits, location fallback, and plate fields. It does not test end-to-end reconciliation. To experiment locally, create a fictional rental covering January 15, 2099, from 09:00 to 11:00 and import the fixture, which contains two charges and one credit.

## Project structure

- `app/` — dashboard, rentals, history and toll views
- `app/components/` — feature components and reusable UI
- `app/lib/` — Prisma client, server actions and CSV parser
- `prisma/schema.prisma` — rental, toll and ticket models
- `fixtures/` and `test_parser.js` — synthetic CSV and parser smoke check

## Data and deployment

This is a personal-use application, not a multi-tenant rental platform. Matching currently uses rental time windows; overlapping rentals and multi-vehicle matching need explicit rules and additional tests. The app has no built-in sign-in. Any deployment connected to real records must have separate access protection.

Keep real records, toll exports, local databases and credentials out of Git. Use only synthetic data for demonstrations and tests.
