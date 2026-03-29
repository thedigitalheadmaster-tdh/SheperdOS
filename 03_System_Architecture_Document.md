# System Architecture Overview

## Architecture Style
Multi-tenant SaaS (Shared database, isolated by church_id)

## High-Level Structure

Frontend:
- Next.js (React)
- Hosted on Vercel

Backend:
- Node.js (NestJS or Express)
- REST API

Database:
- PostgreSQL
- Multi-tenant schema (church_id on all major tables)

Authentication:
- JWT-based authentication
- Role-based access control

Storage:
- Cloud object storage (AWS S3 or Supabase Storage)

## Multi-Tenancy Strategy

- Single database
- Each table includes church_id
- All queries filtered by church_id
- Row-level access validation

## Environments

- Development
- Staging
- Production

## Scalability Strategy

- Horizontal scaling backend
- Managed database with read replicas (future)
- CDN for static assets

## Backup Strategy

- Daily automated backups
- 30-day retention
