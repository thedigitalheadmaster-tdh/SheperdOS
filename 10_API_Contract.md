# API Contract (REST)

## Auth
POST /auth/login
POST /auth/register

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

## Donations
GET /donations
POST /donations

## Reports
GET /reports/dashboard

## Auth Header
Authorization: Bearer <JWT>
