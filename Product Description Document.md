🛡 PRODUCT DESCRIPTION DOCUMENT
Product Name: ShepherdOS
Version: 1.0 (MVP)
Product Type: Multi-Tenant SaaS (Web Application)
Target Market: South African Churches (50–500 members)
1️⃣ PRODUCT OVERVIEW

ShepherdOS is a cloud-based church management system designed to help churches:

Manage members

Track attendance

Record giving

Maintain structured administrative records

Operate securely and responsibly

The system is designed for simplicity, security, and affordability.

Compliance must align with:
Protection of Personal Information Act

2️⃣ PRODUCT OBJECTIVES (MVP)

The MVP must:

Support multiple churches (multi-tenant architecture)

Allow secure account registration and login

Provide core member management functionality

Enable attendance tracking

Enable giving tracking with restricted access

Support role-based permissions

Include subscription billing

Enforce basic data protection compliance

Be stable enough for paying customers

3️⃣ USER ROLES
3.1 Admin

Full access to all modules

Manage users

Manage subscription

Access financial records

3.2 Finance

Access giving module

View financial reports

No access to subscription settings

3.3 Leader

View members

View attendance

No access to financial data

3.4 Data Clerk

Add/edit members

Mark attendance

No access to financial data

Role-based access must be enforced at route and action level.

4️⃣ SYSTEM ARCHITECTURE
4.1 Multi-Tenant Model

Single shared database

All core tables include church_id

Tenant isolation enforced via middleware

No cross-tenant access allowed

5️⃣ FUNCTIONAL REQUIREMENTS
MODULE 1 – Church Registration & Authentication
Features:

Church registration form

Create primary admin user

Email verification

Secure login

Password reset

14-day trial activation

Acceptance Criteria:

Church account created with unique church_id

Admin user linked to church_id

Trial expiration stored in database

Only verified users can log in

MODULE 2 – Member Management
Fields Required:

First Name (Required)

Last Name (Required)

Phone

Email

Address

Date of Birth

Gender

Marital Status

Membership Status (Visitor / Member / Leader)

Join Date

Notes

Consent Given (Boolean)

Consent Timestamp

Features:

Add Member

Edit Member

Delete Member

Search by name/email/phone

Filter by membership status

View member profile

View attendance history

View giving history

Acceptance Criteria:

Member data tied to church_id

Soft delete preferred

Consent must be stored

Data exportable via CSV

MODULE 3 – Services & Attendance
Services Table:

Service Name

Service Date

Type (Sunday / Prayer / Event)

Attendance:

Mark Present / Absent

Bulk mark attendance

Attendance per service summary

Attendance history per member

Acceptance Criteria:

Attendance tied to service_id + member_id

No duplicate attendance per service per member

Attendance view restricted by role

MODULE 4 – Giving Management
Giving Entry:

Member selection

Date

Giving type (Tithe / Offering / Special Donation)

Amount

Notes

Reports:

Monthly giving total

Giving by member

Giving by type

Access Restrictions:

Only Admin and Finance roles.

Acceptance Criteria:

Amount stored as decimal

Financial totals calculated server-side

Financial data not accessible by Leader or Data Clerk roles

MODULE 5 – Dashboard

Dashboard must display:

Total Members

New Members This Month

Attendance This Week

Total Giving This Month

Data must be scoped to church_id.

No complex analytics required.

MODULE 6 – Subscription & Billing
Requirements:

14-day free trial

Monthly subscription plan

Payment gateway integration (Stripe or PayFast)

Webhook handling for payment confirmation

Automatic account suspension if unpaid after grace period

Acceptance Criteria:

Subscription status stored in database

Access restricted if subscription expired

Billing errors logged

MODULE 7 – Data Protection & Compliance

Aligned with:
Protection of Personal Information Act

Required Features:

Privacy Policy acceptance checkbox at registration

Consent logging for members

Data export functionality (CSV)

Member deletion capability

Secure password hashing

HTTPS enforced

6️⃣ NON-FUNCTIONAL REQUIREMENTS
Performance

Page load under 2 seconds

Dashboard queries optimised

Security

Password hashing (bcrypt)

CSRF protection

Input validation

Role-based route middleware

Rate limiting login attempts

Scalability

Must support at least 500 churches without architectural changes

Database indexed on church_id

Reliability

Daily automated database backups

Error logging enabled

7️⃣ DATABASE STRUCTURE (MVP LEVEL)

Tables required:

churches

users

roles

members

services

attendance

offerings

subscriptions

consent_logs

Each primary table must include:

id (primary key)

church_id (foreign key except churches table)

created_at

updated_at

8️⃣ EXPLICITLY EXCLUDED FROM MVP

The following are not included:

Mobile app

SMS integration

Email marketing tools

Multi-branch management

Volunteer scheduling

Child check-in

Advanced analytics

Accounting integrations

Public member portal

API integrations

No additions allowed without version change.

9️⃣ SUCCESS METRICS

MVP considered successful if:

10 churches onboarded

5 convert to paid

System uptime > 99%

No data leakage incidents

Onboarding time < 30 minutes per church

🔟 DEPLOYMENT REQUIREMENTS

Hosted on secure VPS or cloud provider

SSL certificate installed

Production environment isolated

Daily database backup automation

Environment variables secured

11️⃣ RISK CONSIDERATIONS

Primary Risks:

Feature creep

Poor tenant isolation

Subscription billing errors

Compliance mismanagement

Over-engineering

Mitigation:

Strict adherence to MVP scope.

12️⃣ VERSION CONTROL

Product Version: ShepherdOS v1.0
Scope locked upon approval.
Any additional features require v1.1 specification.

FINAL NOTE TO AI DEVELOPER

The goal is not feature richness.

The goal is:

Stability

Security

Simplicity

Monetisation readiness

Deliver a clean, maintainable, production-ready MVP.

No over-engineering.
No speculative features.