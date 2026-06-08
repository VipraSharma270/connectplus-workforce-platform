# Contributing to ConnectPlus

Thank you for your interest in contributing! This document outlines how to get started.

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm 9+

## Getting Started

```bash
git clone https://github.com/VipraSharma270/connectplus-workforce-platform.git
cd connectplus-workforce-platform
npm run install:all

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# Edit backend/.env with your DATABASE_URL

npm run migrate
npm run seed
```

Run in two terminals:

```bash
npm run dev:backend   # http://localhost:4000
npm run dev:frontend  # http://localhost:3000
```

## Development Workflow

1. **Fork** the repository and create a feature branch from `main`.
2. **Make changes** following existing code style and conventions.
3. **Test** locally — run `npm run lint` and `npm run test` in `frontend/`.
4. **Commit** with clear, descriptive messages (see below).
5. **Open a Pull Request** with a summary and test plan.

## Branch Naming

| Prefix | Use case |
|--------|----------|
| `feat/` | New features |
| `fix/` | Bug fixes |
| `docs/` | Documentation only |
| `refactor/` | Code restructuring |
| `chore/` | Tooling, deps, CI |

## Commit Messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(attendance): add confidence threshold config
fix(auth): handle expired refresh tokens gracefully
docs(readme): update environment variables table
```

## Code Style

### Backend (JavaScript / ESM)

- Use ES modules (`import`/`export`)
- Controllers handle HTTP; services contain business logic
- Validate input with `express-validator` + `validate` middleware
- Return `{ data, error }` response shape consistently

### Frontend (TypeScript / React)

- Functional components with hooks
- Server state via TanStack Query
- UI components from `components/ui/` (shadcn/Radix)
- Path alias `@/` maps to `src/`

## Database Migrations

- Base schema: `backend/scripts/01_schema.sql` (via `npm run migrate`)
- Incremental migrations: `02_*.sql` through `16_*.sql`
- Run new migrations with `psql $DATABASE_URL -f backend/scripts/XX_name.sql`

## Pull Request Checklist

- [ ] Code builds and runs locally
- [ ] No secrets or `.env` files committed
- [ ] New env vars documented in `.env.example`
- [ ] API changes reflected in README if user-facing
- [ ] No unnecessary `console.log` in production paths

## Reporting Issues

Include:

- Steps to reproduce
- Expected vs actual behavior
- Node.js and PostgreSQL versions
- Relevant logs (redact secrets)

## Code of Conduct

Be respectful, constructive, and inclusive. Harassment or discrimination will not be tolerated.

## Questions?

Open a [GitHub Discussion](https://github.com/VipraSharma270/connectplus-workforce-platform/discussions) or issue.
