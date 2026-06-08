# ConnectPlus — Project Summary

> **One-liner:** A production-grade, full-stack workforce management platform with AI-powered attendance verification, built for enterprise employee performance tracking.

---

## Problem Statement

Organizations need a unified system to manage employee tasks, attendance, leave, timesheets, and performance — without juggling spreadsheets and disconnected tools. ConnectPlus centralizes these workflows in a mobile-first Progressive Web App backed by a secure REST API.

---

## Solution

ConnectPlus is a monorepo application comprising:

| Layer | Technology | Responsibility |
|-------|------------|----------------|
| Frontend | React 18, TypeScript, Vite, Tailwind, shadcn/ui | Role-based UI, PWA, real-time data via TanStack Query |
| Backend | Node.js, Express, PostgreSQL | REST API, JWT auth, RBAC, business logic |
| AI | Google Gemini 2.5 Flash (vision) | Attendance face verification against profile photos |
| Auth | JWT + httpOnly cookies, Azure AD SSO | Secure session management |

---

## Key Technical Achievements

### Architecture & Migration

- **Supabase → self-hosted migration:** Replaced BaaS with a custom Express API while preserving the `{ data, error }` response contract, minimizing frontend churn.
- **Generic data layer:** `/api/data/:table` provides Supabase-compatible CRUD with server-side RBAC enforcement.
- **16 incremental SQL migrations** for schema evolution without downtime risk.

### Security

- bcrypt password hashing, JWT access/refresh tokens in httpOnly cookies
- Helmet, CORS whitelist, rate limiting on auth endpoints
- Face verification: anti-replay timestamps, retry limits, no image persistence

### AI Integration (Attendance)

- Compares live camera capture against stored profile avatar via multimodal LLM
- Configurable confidence threshold, spoof/multi-face detection flags
- Graceful degradation when API keys are absent (dev mode)

### UX & Delivery

- 6-role RBAC with route guards (`ProtectedRoute`, `AdminRoute`, `OrganizationRoute`)
- First-login onboarding flow with profile completion gate
- PWA install support for mobile workforce use cases
- Responsive design with Radix UI primitives and Framer Motion

---

## Feature Highlights

| Module | Capabilities |
|--------|-------------|
| **Tasks** | Kanban, Gantt, dependencies, evidence, department templates |
| **Attendance** | AI face verify → check-in/out with geolocation |
| **Timesheets** | Work-type categories, weekly/monthly summaries |
| **Leave** | Balance tracking, overlap detection, manager approval |
| **Rooms** | Meeting room booking with conflict checks |
| **Requests** | Internal workflow (submit → approve/reject/forward) |
| **Admin** | Bulk onboard, employee import, task templates, DB reset |
| **Reports** | Organization-level analytics |

---

## Scale & Complexity

- **~25 frontend pages**, **30+ custom hooks**, **16 backend route modules**
- **40+ database tables** with enums, indexes, and audit trails
- **100+ API endpoints** across domain-specific and generic CRUD routes

---

## Skills Demonstrated

| Category | Skills |
|----------|--------|
| **Frontend** | React, TypeScript, Vite, TanStack Query, React Router, Tailwind, PWA |
| **Backend** | Node.js, Express, PostgreSQL, JWT, REST API design, middleware patterns |
| **DevOps** | Environment configuration, SQL migrations, monorepo scripts |
| **AI/ML** | Multimodal vision API integration, inference pipeline, security controls |
| **Soft skills** | System design documentation, migration planning, RBAC modeling |

---

## Target Role Alignment

**Full-Stack Engineer / Software Engineer**

This project demonstrates end-to-end ownership: database schema design, API development, authentication, frontend architecture, and third-party AI integration — suitable for roles requiring production-minded engineering beyond tutorial-level CRUD apps.

**AI Engineer (supplementary)**

The attendance module showcases practical GenAI deployment: prompt engineering for structured JSON output, confidence scoring, fallback strategies, and security hardening — not just model API calls.

---

## Links

| Resource | Path |
|----------|------|
| Live demo | _Deploy and add URL_ |
| Repository | `https://github.com/VipraSharma270/connectplus-workforce-platform` |
| API docs | [README.md#api-overview](README.md#api-overview) |
| Screenshot guide | [SCREENSHOT_GUIDE.md](SCREENSHOT_GUIDE.md) |

---

## Future Roadmap

- Docker Compose for one-command local setup
- CI/CD pipeline (GitHub Actions)
- AI-powered performance scoring (Phase 10)
- E2E tests with Playwright
- Production deployment guide (nginx + PM2)
