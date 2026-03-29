# Database Schema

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
- church_id (FK)
- name
- email (unique per church)
- password_hash
- role
- is_active
- created_at

## members
- id (UUID, PK)
- church_id (FK)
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
- church_id (FK)
- name
- event_date
- type
- created_at

## attendance
- id (UUID, PK)
- church_id (FK)
- event_id (FK)
- member_id (FK)
- status
- created_at

## donations
- id (UUID, PK)
- church_id (FK)
- member_id (FK)
- amount
- category
- donation_date
- payment_method
- recorded_by (FK user_id)
- created_at

## audit_logs
- id (UUID)
- church_id
- user_id
- action
- entity_type
- entity_id
- timestamp
