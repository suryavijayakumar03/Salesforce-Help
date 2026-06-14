# Lightning CRM

A lightweight Salesforce Lightning-inspired CRM built with React, TypeScript, Tailwind CSS, Express, PostgreSQL, Prisma, JWT auth, Zustand, React Hook Form, Zod, and TanStack Table.

The existing Salesforce DX metadata in this repository is left intact. The full-stack CRM lives in:

- `frontend/` - React + TypeScript + Tailwind application
- `backend/` - Express + Prisma REST API
- `shared/` - shared Zod validation schemas and CRM constants

## Features

- JWT login with Admin/User roles
- Leads, Accounts, Contacts, and Opportunities
- List views with search, sorting, pagination, checkbox selection, and bulk actions
- Create, edit, delete, bulk edit, and bulk delete
- Salesforce-like top nav, object tabs, left sidebar, cards, tables, badges, toasts, loading and empty states
- Lead conversion that creates an Account, Contact, and Opportunity in one transaction
- Related records on Account and converted Lead detail pages
- Audit fields and soft delete columns
- Dashboard metrics, opportunity pipeline chart, and activity timeline placeholders
- Prisma seed data: 20 Leads, 10 Accounts, 15 Contacts, 12 Opportunities

## Prerequisites

- Node.js 20+
- PostgreSQL 14+
- npm

## Setup

Create a PostgreSQL database:

```bash
createdb lightning_crm
```

Install dependencies:

```bash
npm install --prefix backend
npm install --prefix frontend
npm install --prefix shared
```

Configure the backend:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` if your PostgreSQL username, password, host, or port differ.

Run migrations and seed data:

```bash
npm run prisma:generate --prefix backend
npm run prisma:migrate --prefix backend
npm run prisma:seed --prefix backend
```

Start the API:

```bash
npm run dev --prefix backend
```

Start the frontend in another terminal:

```bash
npm run dev --prefix frontend
```

Open `http://localhost:5173`.

Demo users:

- `admin@crm.local` / `password123`
- `user@crm.local` / `password123`

## API

All CRM object routes require `Authorization: Bearer <token>`.

```text
POST /auth/login
GET  /dashboard

GET    /leads
POST   /leads
GET    /leads/:id
PUT    /leads/:id
DELETE /leads/:id
POST   /leads/bulk-update
POST   /leads/bulk-delete
POST   /leads/:id/convert

GET    /accounts
POST   /accounts
GET    /accounts/:id
PUT    /accounts/:id
DELETE /accounts/:id
POST   /accounts/bulk-update
POST   /accounts/bulk-delete

GET    /contacts
POST   /contacts
GET    /contacts/:id
PUT    /contacts/:id
DELETE /contacts/:id
POST   /contacts/bulk-update
POST   /contacts/bulk-delete

GET    /opportunities
POST   /opportunities
GET    /opportunities/:id
PUT    /opportunities/:id
DELETE /opportunities/:id
POST   /opportunities/bulk-update
POST   /opportunities/bulk-delete
```

## Lead Conversion

`POST /leads/:id/convert` creates:

- Account: `Lead Company -> Account Name`
- Contact: `Lead First Name + Last Name`, email, phone, linked to Account
- Opportunity: `<Company> Opportunity`, stage `Prospecting`, amount `0`, close date today + 30 days

The original Lead becomes `Converted`, stores converted record references, and cannot be converted twice.
