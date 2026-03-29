# TECHNICAL CONTEXT MASTER FILE
## Product: ShepherdOS (Working Name)
## Type: Multi-Tenant SaaS Church Management Platform
## Founder: Solo Founder
## Stage: MVP Development
## Market Scope: National, Scalable

---

# 1. PRODUCT OVERVIEW

ShepherdOS is a multi-tenant SaaS church management system designed for churches with 50–500 members. It provides structured member management, attendance tracking, donation tracking, and reporting.

The system must be:

- Simple
- Secure
- Scalable
- Multi-tenant
- Role-based
- National-ready

This is NOT an enterprise ERP system.
This is NOT an accounting system.
This is a focused church administration platform.

---

# 2. CORE MVP FEATURES

## 2.1 Church Account Setup
- Church registration
- Church profile management
- Logo upload
- Church-level isolation

## 2.2 Role-Based User Management
Roles:
- Super Admin (platform)
- Church Admin
- Pastor
- Finance Manager
- Volunteer

## 2.3 Member Management
- Add member
- Edit member
- Delete member
- Search/filter members
- CSV bulk import
- Member profile page

## 2.4 Attendance Tracking
- Create event/service
- Mark attendance
- View attendance history
- Attendance reports

## 2.5 Donation Management
- Manual donation entry
- Link donation to member
- Donation categories
- Donation reports
- Monthly summaries

## 2.6 Dashboard
- Total members
- Attendance trends
- Monthly giving total
- Recent activity feed

---

# 3. EXCLUDED FROM MVP

Do NOT build:

- Payroll
- Full accounting system
- SMS/email campaigns
- Volunteer scheduling
- Online payments (Phase 2)
- Mobile apps
- Automation workflows

Scope must remain tight.

---

# 4. SYSTEM ARCHITECTURE

## 4.1 Architecture Type
Multi-tenant SaaS using shared database with church_id isolation.

## 4.2 Tech Stack

Frontend:
- Next.js (React)
- TailwindCSS
- Deployed on Vercel

Backend:
- Node.js
- NestJS (preferred) or Express
- REST API architecture

Database:
- PostgreSQL
- Managed (Supabase or AWS RDS)

Authentication:
- JWT-based auth
- Bcrypt password hashing
- Role-based access middleware

Storage:
- Cloud object storage (S3 compatible)

---

# 5. MULTI-TENANCY MODEL

All major tables MUST include:

church_id (UUID)

Rules:
- Every query must filter by church_id
- No cross-church data access
- Middleware validates church context
- Super Admin bypass allowed

This is critical for national scaling.

---

# 6. DATABASE SCHEMA

## churches
- id (UUID, PK)
- name
- address
- email
- phone
- logo_url
- created_at

## users
- id (UUID, PK)
- church_id (UUID, FK)
- name
- email (unique per church)
- password_hash
- role
- is_active
- created_at

## members
- id (UUID, PK)
- church_id (UUID, FK)
- first_name
- last_name
- phone
- email
- gender
- date_of_birth
- membership_status
- created_at

## events
- id (UUID, PK)
- church_id (UUID, FK)
- name
- event_date
- type
- created_at

## attendance
- id (UUID, PK)
- church_id (UUID, FK)
- event_id (UUID, FK)
- member_id (UUID, FK)
- status
- created_at

## donations
- id (UUID, PK)
- church_id (UUID, FK)
- member_id (UUID, FK)
- amount (decimal)
- category
- donation_date
- payment_method
- recorded_by (UUID, FK user)
- created_at

## audit_logs
- id (UUID)
- church_id
- user_id
- action
- entity_type
- entity_id
- timestamp

All foreign keys must enforce referential integrity.

---

# 7. ROLE & PERMISSIONS

## Super Admin
- Manage churches
- View platform analytics
- Suspend accounts

## Church Admin
- Manage users
- Manage members
- Manage events
- View reports
- Record donations

## Pastor
- View members
- View attendance reports
- View giving summary (read-only)

## Finance Manager
- Record donations
- View/export financial reports

## Volunteer
- Mark attendance only

Access control must be middleware-based and enforced at API level.

---

# 8. API DESIGN

Base URL:
`/api/v1`

## Auth
POST /auth/register
POST /auth/login

## Members
GET /members
POST /members
PUT /members/:id
DELETE /members/:id

## Events
GET /events
POST /events

## Attendance
POST /attendance
GET /attendance/event/:eventId

## Donations
GET /donations
POST /donations

## Reports
GET /reports/dashboard

Auth Header:
Authorization: Bearer <JWT>

---

# 9. NON-FUNCTIONAL REQUIREMENTS

Performance:
- API response < 300ms
- Dashboard load < 2s

Availability:
- 99.9% uptime target

Security:
- HTTPS required
- Bcrypt password hashing
- JWT expiry 24h
- Audit logs for donation edits/deletes

Backups:
- Daily automated DB backups
- 30-day retention

Scalability Target:
- 10,000 churches
- 1M+ members total

---

# 10. UX PRINCIPLES

- Simple dashboards
- Large readable typography
- No technical jargon
- Mobile responsive
- Clean financial reporting UI
- Guided onboarding flow

Design must prioritize clarity over feature density.

---

# 11. PRICING STRUCTURE (LOGIC ONLY)

Starter:
- Up to 100 members

Growth:
- Up to 500 members

Network:
- Multi-branch support (future)

14-day free trial.
7-day grace if member limit exceeded.

Billing integration not required for MVP (mocked system acceptable).

---

# 12. REPORTING DEFINITIONS

## Dashboard Metrics

Total Members:
COUNT(members WHERE membership_status = 'active')

Monthly Attendance:
COUNT(attendance WHERE month = current_month)

Monthly Giving:
SUM(donations WHERE month = current_month)

Reports must always filter by church_id.

---

# 13. SECURITY MODEL

- Role-based middleware
- Church-level isolation enforcement
- Financial activity audit logging
- Soft delete for donations (no hard deletes)
- Super Admin override logs required

---

# 14. DEVELOPMENT RULES FOR AI

- Do not expand feature scope.
- Follow schema strictly.
- Enforce multi-tenancy everywhere.
- Follow REST conventions.
- Use clean modular architecture.
- No overengineering.
- Keep MVP simple.

---

# 15. SUCCESS CRITERIA FOR MVP

MVP is complete when:

- A church can register
- Add members
- Track attendance
- Record donations
- View dashboard summary
- Multiple churches can use system without data leakage

---

END OF MASTER FILE
