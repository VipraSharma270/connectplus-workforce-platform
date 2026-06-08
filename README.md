# ConnectPlus — Workforce Management Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-green)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14%2B-336791?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

> **Full-stack employee performance & workforce management platform** with AI-powered attendance verification, task management, timesheets, leave workflows, and role-based dashboards.

---

## 📋 Overview

**ConnectPlus** is an enterprise-grade web application for managing employee operations end-to-end. It replaces fragmented spreadsheets and disconnected HR tools with a unified **Progressive Web App** backed by a secure **REST API** and **PostgreSQL** database.

Originally built on Supabase, the project was migrated to a self-hosted **Node.js + Express** backend — demonstrating real-world BaaS-to-custom-API migration skills.

| Audience | Value |
|----------|-------|
| **Employees** | Tasks, attendance, timesheets, leave, room booking |
| **Managers** | Team oversight, task assignment, leave approval |
| **HR / Admin** | Employee onboarding, roles, templates, analytics |
| **Organization** | Cross-team performance reports |

---

## ✨ Features

| Module | Highlights |
|--------|-----------|
| 🔐 **Authentication** | Email/password, Microsoft Azure AD SSO, JWT + httpOnly cookies |
| 👤 **RBAC** | 6 roles: employee, team_lead, manager, hr, admin, organization |
| ✅ **Tasks** | Kanban, Gantt chart, dependencies, evidence, department templates |
| 📸 **Attendance** | AI face verification (Gemini vision) → check-in/out |
| ⏱️ **Timesheets** | Work-type categories, weekly/monthly summaries |
| 🏖️ **Leave** | Balance tracking, overlap detection, manager approval |
| 🏢 **Room Booking** | Meeting rooms with conflict detection |
| 📨 **Requests** | Internal workflow: submit → approve/reject/forward |
| 📊 **Performance** | Metrics, skills tracking, manager reviews |
| 🛠️ **Admin Panel** | Bulk onboard, API import, task templates, DB management |
| 📱 **PWA** | Installable mobile app with offline-ready assets |

---

## 🏗️ Architecture

```mermaid
flowchart TB
    subgraph Client["Frontend (React PWA)"]
        UI[Pages & Components]
        RQ[TanStack Query]
        Auth[Auth Context + MSAL]
    end

    subgraph API["Backend (Express)"]
        Routes[Route Modules]
        MW[Auth / RBAC Middleware]
        SVC[Services Layer]
    end

    subgraph Data["Data Layer"]
        PG[(PostgreSQL)]
        FS[File Storage]
    end

    subgraph AI["AI Services"]
        Gemini[Google Gemini Vision]
        Lovable[Lovable AI Gateway]
    end

    UI --> RQ --> Routes
    Auth --> Routes
    Routes --> MW --> SVC
    SVC --> PG
    SVC --> FS
    SVC --> Gemini
    SVC --> Lovable
```

<details>
<summary><strong>Request flow (authentication)</strong></summary>

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend API
    participant DB as PostgreSQL

    U->>F: Enter credentials
    F->>B: POST /api/auth/login
    B->>DB: Verify user + bcrypt hash
    DB-->>B: User record
    B-->>F: JWT in httpOnly cookie
    F-->>U: Redirect to dashboard
    U->>F: Navigate to protected route
    F->>B: GET /api/auth/session (cookie)
    B-->>F: Session + roles
```

</details>

<details>
<summary><strong>AI attendance inference pipeline</strong></summary>

```mermaid
flowchart LR
    A[Camera Capture] --> B[POST /attendance/verify-face]
    B --> C{Profile avatar exists?}
    C -->|No| D[Reject: no_face_profile]
    C -->|Yes| E[Send images to Gemini Vision]
    E --> F{confidence >= threshold?}
    F -->|Yes| G[Issue 2-min verification JWT]
    F -->|No| H[Reject + retry counter]
    G --> I[POST /attendance/check-in]
```

</details>

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| React 18 + TypeScript | UI framework |
| Vite 8 | Build tool & dev server |
| TanStack Query | Server state management |
| React Router 6 | Client-side routing |
| Tailwind CSS + shadcn/ui | Styling & components |
| Framer Motion | Animations |
| Recharts | Analytics charts |
| MSAL Browser | Microsoft SSO |
| Vitest | Unit testing |

### Backend

| Technology | Purpose |
|------------|---------|
| Node.js 18+ (ESM) | Runtime |
| Express 4 | HTTP framework |
| PostgreSQL 14+ | Primary database |
| pg | Connection pooling |
| JWT + bcrypt | Authentication |
| express-validator | Input validation |
| Helmet + CORS + rate-limit | Security |
| Multer | File uploads |

### AI / ML

| Component | Details |
|-----------|---------|
| Model | Google Gemini 2.5 Flash (multimodal vision) |
| Use case | Face match: live capture vs profile avatar |
| Fallback | Lovable AI Gateway |
| Output | Structured JSON: `{ match, confidence, flags }` |

---

## 🚀 Installation

### Prerequisites

- **Node.js** ≥ 18
- **PostgreSQL** ≥ 14
- **npm** ≥ 9

### 1. Clone the repository

```bash
git clone https://github.com/VipraSharma270/connectplus-workforce-platform.git
cd connectplus-workforce-platform
```

### 2. Install dependencies

```bash
npm run install:all
```

Or manually:

```bash
cd backend && npm install
cd ../frontend && npm install --legacy-peer-deps
```

### 3. Configure environment

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Edit `backend/.env` — set at minimum:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/employee_app
JWT_SECRET=your-strong-secret-min-32-chars
```

### 4. Create database & migrate

```bash
# Create database (psql or pgAdmin)
createdb employee_app

# Run base schema
npm run migrate

# Run incremental migrations (02–16)
psql $DATABASE_URL -f backend/scripts/02_audit_views.sql
# ... repeat for 03 through 16, or run all:
for f in backend/scripts/{02..16}_*.sql; do psql $DATABASE_URL -f "$f"; done
```

### 5. Seed demo users (optional)

```bash
npm run seed
```

### 6. Start development servers

**Terminal 1 — Backend:**

```bash
npm run dev:backend
# → http://localhost:4000/api
```

**Terminal 2 — Frontend:**

```bash
npm run dev:frontend
# → http://localhost:3000
```

---

## 🔑 Environment Variables

<details>
<summary><strong>Backend (<code>backend/.env</code>)</strong></summary>

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_URL` | ✅ | — | PostgreSQL connection string |
| `JWT_SECRET` | ✅ (prod) | dev fallback | JWT signing secret |
| `PORT` | — | `4000` | Server port |
| `API_PREFIX` | — | `/api` | API route prefix |
| `NODE_ENV` | — | `development` | Environment |
| `CORS_ORIGIN` | — | localhost origins | Allowed frontend URLs |
| `AZURE_CLIENT_ID` | — | — | Microsoft SSO client ID |
| `AZURE_TENANT_ID` | — | `common` | Azure tenant |
| `FACE_VERIFICATION_AI_API_KEY` | — | — | Google Gemini API key (`AIza…`) |
| `LOVABLE_API_KEY` | — | — | Lovable gateway key (`sk_…`) |
| `FACE_VERIFICATION_CONFIDENCE_THRESHOLD` | — | `75` | Face match threshold (0–100) |

See [`backend/.env.example`](backend/.env.example) for the full list.

</details>

<details>
<summary><strong>Frontend (<code>frontend/.env</code>)</strong></summary>

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `VITE_API_URL` | — | `http://localhost:4000/api` | Backend API base URL |
| `VITE_USE_CUSTOM_BACKEND` | — | — | Enable Node.js backend |
| `VITE_AZURE_CLIENT_ID` | — | — | Microsoft SSO client ID |
| `VITE_AZURE_TENANT_ID` | — | `common` | Azure tenant |
| `VITE_AZURE_REDIRECT_URI` | — | auto | OAuth callback URL |
| `VITE_ORGANIZATION_NAME` | — | `ConnectPlus` | Branding text |

See [`frontend/.env.example`](frontend/.env.example) for the full list.

</details>

---

## 📖 Usage

### Demo credentials (after `npm run seed`)

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@demo.com` | `AdminDemo123!` |
| Manager | `manager1@demo.com` | `ManagerDemo123!` |
| Employee | `emp1@demo.com` | `EmployeeDemo123!` |

### Create a custom user

```bash
cd backend
node scripts/create-login-user.js you@company.com YourPassword "Your Name" admin
```

### Key workflows

1. **Login** → `/auth` → dashboard
2. **First login** → onboarding → complete profile (avatar required for attendance)
3. **Check in** → `/attendance` → face verify → confirm location
4. **Log time** → `/timesheet` → add entry by work type
5. **Apply leave** → `/leave` → manager approves at `/manager`
6. **Manage team** → `/manager` (manager role) or `/admin` (admin role)

---

## 📡 API Overview

Base URL: `http://localhost:4000/api`

<details>
<summary><strong>Authentication — <code>/api/auth</code></strong></summary>

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/login` | Email/password sign-in |
| `POST` | `/microsoft` | Microsoft ID token sign-in |
| `POST` | `/refresh` | Refresh session |
| `GET` | `/session` | Current session |
| `POST` | `/logout` | Sign out |
| `POST` | `/reset-password` | Request password reset |
| `PUT` | `/password` | Update password (auth) |

</details>

<details>
<summary><strong>Attendance — <code>/api/attendance</code></strong></summary>

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/verify-face` | AI face verification → 2-min JWT |
| `POST` | `/check-in` | Daily check-in |
| `POST` | `/check-out` | Daily check-out |

</details>

<details>
<summary><strong>Tasks — <code>/api/tasks</code></strong></summary>

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/departments` | List template departments |
| `GET` | `/templates/:department` | Department task templates |
| `GET` | `/workload` | Workload analytics |
| `POST` | `/dept-task` | Create task from template |

</details>

<details>
<summary><strong>Timesheets — <code>/api/timesheets</code></strong></summary>

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/` | Create entry |
| `PUT` | `/:id` | Update entry |
| `GET` | `/weekly` | Weekly summary |
| `GET` | `/monthly` | Monthly summary |
| `GET` | `/` | List entries |

</details>

<details>
<summary><strong>Leave — <code>/api/leaves</code></strong></summary>

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/dashboard` | Leave dashboard data |
| `POST` | `/:leaveId/approve` | Approve leave |
| `POST` | `/:leaveId/reject` | Reject leave |

</details>

<details>
<summary><strong>Admin — <code>/api/admin</code></strong></summary>

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/action` | Multi-action admin RPC |
| `POST` | `/bulk-onboard` | Bulk employee onboarding |
| `GET` | `/employees/:userId/stats` | Employee work statistics |
| `GET/POST/PATCH/DELETE` | `/task-templates` | Task template CRUD |

</details>

<details>
<summary><strong>Generic CRUD — <code>/api/data/:table</code></strong></summary>

Supabase-compatible data layer for tables: `profiles`, `tasks`, `projects`, `attendance`, `leaves`, `timesheets`, `notifications`, and 30+ more.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/:table` | List with query filters |
| `GET` | `/:table/single` | Single row |
| `POST` | `/:table` | Insert (RBAC enforced) |
| `PATCH` | `/:table` | Update (RBAC enforced) |
| `DELETE` | `/:table` | Delete (RBAC enforced) |

</details>

> Full API checklist: [`docs/API_ROUTES_CHECKLIST.md`](docs/API_ROUTES_CHECKLIST.md)

---

## 📁 Project Structure

```
connectplus-workforce-platform/
├── backend/                    # Node.js Express API
│   ├── src/
│   │   ├── config/             # Database pool, env config
│   │   ├── controllers/        # HTTP request handlers
│   │   ├── middleware/         # Auth, RBAC, validation, errors
│   │   ├── routes/             # API route definitions (16 modules)
│   │   ├── services/           # Business logic (auth, face verify, etc.)
│   │   ├── repositories/       # Data access layer
│   │   ├── validators/         # Input validation schemas
│   │   └── index.js            # Server entry point
│   ├── scripts/                # SQL migrations, seed scripts
│   └── .env.example
├── frontend/                   # React PWA
│   ├── src/
│   │   ├── components/         # UI by feature (admin, tasks, attendance…)
│   │   ├── contexts/           # Auth providers
│   │   ├── hooks/              # Feature hooks (30+)
│   │   ├── integrations/api/   # API client
│   │   ├── pages/              # Route pages (25)
│   │   └── types/              # TypeScript definitions
│   └── .env.example
├── docs/                       # Technical documentation
│   └── assets/screenshots/     # README demo images
├── CONTRIBUTING.md
├── CHANGELOG.md
├── SCREENSHOT_GUIDE.md
├── PROJECT_SUMMARY.md
├── LICENSE
└── package.json                # Monorepo convenience scripts
```

---

## 📸 Demo

> Screenshots are placeholders until captured. See [SCREENSHOT_GUIDE.md](SCREENSHOT_GUIDE.md) for step-by-step instructions.

| Login | Employee Dashboard |
|-------|-------------------|
| ![Login](docs/assets/screenshots/01-login.png) | ![Dashboard](docs/assets/screenshots/03-employee-dashboard.png) |
| _Secure authentication with email/password and Microsoft SSO_ | _Employee home dashboard with tasks and quick actions_ |

| Tasks | Attendance (AI) |
|-------|-----------------|
| ![Tasks](docs/assets/screenshots/04-tasks-kanban.png) | ![Attendance](docs/assets/screenshots/06-attendance-verify.png) |
| _Kanban task management with evidence and dependencies_ | _AI-powered face verification for check-in_ |

| Manager Dashboard | Admin Panel |
|-------------------|-------------|
| ![Manager](docs/assets/screenshots/10-manager-dashboard.png) | ![Admin](docs/assets/screenshots/12-admin-dashboard.png) |
| _Team oversight and task assignment_ | _Employee management and system configuration_ |

---

## 🔮 Future Improvements

- [ ] Docker Compose for one-command setup (Postgres + API + frontend)
- [ ] GitHub Actions CI/CD pipeline
- [ ] Playwright E2E test suite
- [ ] AI-powered performance scoring (Phase 10 roadmap)
- [ ] Real-time notifications via WebSockets
- [ ] Multi-tenant organization support
- [ ] Production deployment guide (nginx + PM2 + SSL)
- [ ] OpenAPI/Swagger auto-generated docs

---

## 📚 Additional Documentation

| Document | Description |
|----------|-------------|
| [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) | Recruiter-friendly project overview |
| [SCREENSHOT_GUIDE.md](SCREENSHOT_GUIDE.md) | Portfolio screenshot capture guide |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guidelines |
| [docs/TECHNICAL.md](docs/TECHNICAL.md) | Deep technical architecture |
| [docs/PRD.md](docs/PRD.md) | Product requirements |
| [docs/MIGRATION_SUPABASE_TO_NODE.md](docs/MIGRATION_SUPABASE_TO_NODE.md) | BaaS migration guide |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👤 Author

Built as a portfolio project demonstrating full-stack engineering, system design, and practical AI integration.

**Connect with me:** _[Add your LinkedIn / portfolio URL]_
