# BookRental — Full MUI Admin + Node.js + MongoDB

A responsive, production-oriented admin dashboard for mobile, tablet, laptop and desktop.

## Stack
- React 19 + TypeScript + Vite
- Material UI (MUI) + MUI Icons
- Recharts for dashboards and analytics
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcrypt authentication

## No Supabase
This project has no Supabase dependency, configuration, migration folder, client, or environment variables. Data and authentication are handled by Node.js + MongoDB.

## Features
- Secure JWT admin login
- Responsive navigation with mobile drawer
- Light/dark admin theme
- KPI dashboard
- Revenue trend chart
- Catalog health chart
- Recent orders
- Low-stock and inactive-book alerts
- Books CRUD
- Authors CRUD
- Users CRUD with password hashing
- Orders CRUD
- Categories CRUD
- Search and pagination
- Delete confirmations
- Status management
- Analytics dashboard
- Store settings
- MongoDB persistence
- REST API

## Setup
1. Install Node.js 20+ and MongoDB.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` and a strong `JWT_SECRET`.
3. Run `npm install`.
4. Start the API: `npm run server`.
5. In another terminal start the UI: `npm run dev`.
6. Create the first admin by POSTing to `/api/auth/seed-admin`:

```json
{"email":"admin@bookrental.com","password":"Admin@123"}
```

7. Open `http://localhost:5173/admin/login`.

## Production build
`npm run build`
