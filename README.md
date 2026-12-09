# Contractor Payments

A small full-stack app to track payments to a global team of contractors in their local currencies, with totals in USD.

![Screenshot](docs/screenshot.png)

## Stack

- **Front-end:** React 19 (function components and hooks), TypeScript, Vite
- **Back-end:** Node.js, Express 5, TypeScript, REST API
- **Database:** PostgreSQL 16 (Docker)
- **Tests:** Jest + ts-jest

## Features

- Add contractors with country and payout currency
- Add payments with amount and due date
- Mark payments as paid or pending
- Summary of paid and pending totals in USD
- Server-side validation and clear API errors

## Run locally

```bash
# 1. Database
docker compose up -d

# 2. API (http://localhost:3001)
cd server
npm install
npm run dev

# 3. Client (http://localhost:5173)
cd ../client
npm install
npm run dev
```

Run the tests:

```bash
cd server && npm test
```

## API

| Method | Path | Description |
| ------ | ---- | ----------- |
| GET | /api/contractors | List contractors |
| POST | /api/contractors | Add a contractor |
| GET | /api/payments | List payments with USD amount |
| POST | /api/payments | Add a payment |
| PATCH | /api/payments/:id/status | Set status to `paid` or `pending` |
| GET | /api/summary | Paid and pending totals in USD |
| GET | /api/currencies | Supported currencies |

## Notes

- Exchange rates are fixed sample values in `server/src/currency.ts`.
- Built with AI assistance (Claude) as a learning project, moving from PHP/MySQL to TypeScript, React, Express and PostgreSQL.
