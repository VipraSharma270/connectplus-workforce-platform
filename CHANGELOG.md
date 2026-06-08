# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-06-08

### Added

- Full-stack monorepo: React (Vite) frontend + Express (Node.js) backend
- PostgreSQL schema with 16 incremental SQL migrations
- JWT authentication with httpOnly cookies and refresh tokens
- Microsoft Azure AD (Entra ID) SSO integration
- Role-based access control (employee, team_lead, manager, hr, admin, organization)
- Employee dashboard with tasks, performance, skills, and history
- AI-powered attendance face verification (Google Gemini / Lovable gateway)
- Timesheet module with work-type categorization
- Leave management with manager approval workflow
- Meeting room booking with conflict detection
- Internal request workflow (submit, approve, reject, forward)
- Manager dashboard for task assignment and team oversight
- Admin panel: employee CRUD, bulk onboarding, task templates, DB reset
- Organization-level reports and analytics
- PWA support (service worker, install prompt)
- Generic `/api/data/:table` CRUD layer (Supabase-compatible API shape)
- Demo user seed script and login user creation utility
- Comprehensive documentation (README, CONTRIBUTING, SCREENSHOT_GUIDE, PROJECT_SUMMARY)

### Changed

- Migrated from Supabase to self-hosted Node.js + PostgreSQL backend
- Replaced legacy TensorFlow.js/Python face matching with AI vision API

### Security

- Helmet, CORS, rate limiting on auth routes
- bcrypt password hashing
- Face verification anti-replay and retry limits

[1.0.0]: https://github.com/VipraSharma270/connectplus-workforce-platform/releases/tag/v1.0.0
