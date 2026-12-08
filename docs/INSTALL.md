# Mongol Poker — local development

## Requirements

- Node.js 20.9 or newer (Node.js 22 LTS is recommended).
- npm 10 or newer.
- Internet connection for first dependency installation.

## First-time setup on Windows

Run these commands from the project root (`mongol-poker/`, the folder containing the main `package.json`):

```powershell
npm install
Copy-Item .env.example .env
Copy-Item apps/web/.env.local.example apps/web/.env.local
npm run db:setup
npm run dev
```

Open <http://localhost:3000>.

To register, open <http://localhost:3000/register>, enter a username, email, and password of at least 8 characters. A successful registration creates the account in the local SQLite database and signs the user in.

## macOS / Linux

```bash
npm install
cp .env.example .env
cp apps/web/.env.local.example apps/web/.env.local
npm run db:setup
npm run dev
```

## Useful commands

```bash
npm run dev          # Development server
npm run typecheck    # TypeScript check
npm run build        # Production build
npm run db:generate  # Generate Prisma Client
npm run db:push      # Apply schema to local SQLite database
```

## Troubleshooting

- Run all commands from the project root, not from `apps/web`.
- If Prisma reports that `DATABASE_URL` is missing, check that both `.env` and `apps/web/.env.local` exist and contain `DATABASE_URL="file:./dev.db"`.
- If Prisma Client is missing, run `npm run db:setup` again.
- To reset local test accounts, stop the server and delete `prisma/dev.db`, then run `npm run db:push`.

## Current implementation status

Implemented in this milestone:

- Mongolian-language responsive homepage and lobby preview.
- Registration and login API routes.
- SQLite persistence through Prisma.
- Scrypt password hashing and HttpOnly session cookies.
- Duplicate username/email validation and basic input validation.

Still to be implemented:

- Email verification and password reset delivery.
- Persistent rate limiting and production monitoring.
- Real-time multiplayer tables and full poker hand lifecycle.
- Tournament operations and admin API.

This project is free-to-play only. Virtual points have no monetary value and cannot be bought, transferred, redeemed, or withdrawn.
