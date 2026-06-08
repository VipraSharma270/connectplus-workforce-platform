# Screenshot Guide

Use this guide to capture portfolio-ready screenshots for the README and LinkedIn.

> **Tip:** Run the app at `http://localhost:3000` with demo users seeded (`npm run seed`).  
> Use a 1440×900 or 1280×800 browser window for consistent framing.

---

## Prerequisites

1. Start backend and frontend (`npm run dev:backend` + `npm run dev:frontend`)
2. Seed demo data: `npm run seed`
3. Log in with `admin@demo.com` / `AdminDemo123!` for admin views
4. Log in with `emp1@demo.com` / `EmployeeDemo123!` for employee views

Save all screenshots to: `docs/assets/screenshots/`

---

## Capture Sequence

| # | Filename | Page / URL | Role | What to show |
|---|----------|------------|------|--------------|
| 1 | `01-login.png` | `/auth` | — | Login form with email/password and Microsoft SSO button |
| 2 | `02-onboarding.png` | `/onboarding` | Employee (first login) | Welcome onboarding screen |
| 3 | `03-employee-dashboard.png` | `/` | Employee | Home dashboard — tasks summary, quick actions |
| 4 | `04-tasks-kanban.png` | `/tasks` | Employee | Task list or kanban view with status columns |
| 5 | `05-task-detail.png` | `/tasks/:id` | Employee | Task detail — comments, evidence, subtasks |
| 6 | `06-attendance-verify.png` | `/attendance` | Employee | Face verification camera capture UI |
| 7 | `07-attendance-success.png` | `/attendance` | Employee | Successful check-in confirmation |
| 8 | `08-timesheet.png` | `/timesheet` | Employee | Weekly timesheet with work-type entries |
| 9 | `09-leave.png` | `/leave` | Employee | Leave balance and application form |
| 10 | `10-manager-dashboard.png` | `/manager` | Manager | Manager task assignment and team overview |
| 11 | `11-performance.png` | `/performance` | Employee | Performance metrics and charts |
| 12 | `12-admin-dashboard.png` | `/admin` | Admin | Admin panel — employee list and stats |
| 13 | `13-reports.png` | `/reports` | Organization | Organization analytics / reports page |
| 14 | `14-room-booking.png` | `/rooms` | Employee | Meeting room calendar and booking |
| 15 | `15-error-handling.png` | Any | — | Toast error or form validation message |

---

## Step-by-Step Instructions

### 1. Login Page (`01-login.png`)

1. Open incognito window → `http://localhost:3000/auth`
2. Ensure form is visible (do not log in yet)
3. Capture full viewport

**README caption:** *Secure authentication with email/password and Microsoft SSO.*

---

### 2. Employee Dashboard (`03-employee-dashboard.png`)

1. Log in as `emp1@demo.com`
2. Complete onboarding if prompted (skip profile photo or upload any image)
3. Navigate to `/`
4. Capture dashboard with sidebar visible

**README caption:** *Employee home dashboard with tasks, attendance, and quick navigation.*

---

### 3. Tasks (`04-tasks-kanban.png`, `05-task-detail.png`)

1. Go to `/tasks`
2. Capture list/kanban view
3. Click any task → capture detail page with tabs

**README caption:** *Kanban-style task management with comments, evidence, and dependencies.*

---

### 4. Attendance (`06-attendance-verify.png`, `07-attendance-success.png`)

1. Ensure profile has an avatar (`/profile`)
2. Go to `/attendance`
3. Capture camera verification step
4. Complete verification → capture success state

**README caption:** *AI-powered face verification for secure attendance check-in.*

> If AI keys are not configured, capture the UI with a "verification skipped" or error toast for `15-error-handling.png`.

---

### 5. Timesheet (`08-timesheet.png`)

1. Navigate to `/timesheet`
2. Add a sample entry (Project Work, 2 hours)
3. Capture weekly view with the new entry

**README caption:** *Timesheet logging with work-type categorization and weekly summaries.*

---

### 6. Manager Dashboard (`10-manager-dashboard.png`)

1. Log out → log in as `manager1@demo.com`
2. Go to `/manager`
3. Capture task creation or team workload view

**README caption:** *Manager dashboard for task assignment and team oversight.*

---

### 7. Admin Panel (`12-admin-dashboard.png`)

1. Log in as `admin@demo.com`
2. Go to `/admin`
3. Capture employee management table

**README caption:** *Admin panel for employee onboarding, roles, and system configuration.*

---

### 8. Reports (`13-reports.png`)

1. Assign `organization` role to a test user, or use admin if reports are accessible
2. Navigate to `/reports`
3. Capture analytics charts

**README caption:** *Organization-level performance reports and analytics.*

---

### 9. Error Handling (`15-error-handling.png`)

1. Attempt login with wrong password, or submit an invalid form
2. Capture toast notification or inline validation error

**README caption:** *Graceful error handling with user-friendly feedback.*

---

## README Integration

After capturing, update `README.md` demo section:

```markdown
![Login](docs/assets/screenshots/01-login.png)
*Secure authentication with email/password and Microsoft SSO.*

![Dashboard](docs/assets/screenshots/03-employee-dashboard.png)
*Employee home dashboard with tasks and quick actions.*
```

---

## Quality Checklist

- [ ] No browser devtools visible
- [ ] No real API keys or passwords in screenshots
- [ ] Consistent browser zoom (100%)
- [ ] Light mode preferred for readability (or document dark mode choice)
- [ ] PNG format, compressed (< 500 KB each if possible)
- [ ] Filenames match the table above
