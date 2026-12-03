# Car Rental Tracker

[Try the interactive demo](https://rental-tracker-showcase.returnoffinity.chatgpt.site) · Synthetic data only. Try importing a sample batch to see how charges are matched to rentals.

A personal dashboard for tracking car rentals, payments, and tolls. Import a toll CSV to match charges to rentals by transaction time, then review unmatched charges separately.

Built with assistance from Antigravity and Gemini Pro to organize my own rentals.

## Stack

Next.js 16 (App Router), React 19, Prisma 5, PostgreSQL, and Tailwind CSS.

## Run locally

Use Node.js 20.9 or newer and an empty PostgreSQL database dedicated to development. Create a `.env` file in the project root:

```dotenv
STORAGE_DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/rental_tracker"
STORAGE_DATABASE_URL_UNPOOLED="postgresql://USER:PASSWORD@localhost:5432/rental_tracker"
```

```bash
npm ci
npx prisma db push
npm run dev
```

Open [localhost:3000](http://localhost:3000). Both database URLs can be the same for a local PostgreSQL instance without connection pooling. If your hosted provider uses pooling, use its direct connection URL for `STORAGE_DATABASE_URL_UNPOOLED`. Use `prisma db push` here only on an empty local database.

## Project structure

- `app/`: dashboard, rental and toll views, and UI components
- `app/lib/`: Prisma client, server actions, and CSV parsing
- `prisma/schema.prisma`: rental, toll, and ticket data models

## Data and deployment

Use only synthetic data in demos and test fixtures. Keep real records, toll exports, local databases, and credentials out of Git. The app itself does not provide sign-in. Any deployment connected to real records must have separate access protection.
