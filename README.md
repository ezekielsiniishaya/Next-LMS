# Next LMS

A learning management system (LMS) for universities, built with **Next.js**, **Prisma**, and **PostgreSQL**. Students, lecturers, and admins get role-based dashboards for courses, assignments, grades, and communication.

## Stack

- **Next.js 15** (pages router) + **React 19**
- **TypeScript**
- **Prisma 6** + **PostgreSQL**
- **Tailwind CSS** + shadcn/ui components
- **JWT authentication** with hashed passwords

## Features

- **Auth:** register, login, forgot password, protected routes
- **Roles:** student, lecturer, admin
- **Dashboards:** analytics, courses, assignments, grades and result approval, calendar, chatrooms, meetings, messages, notifications, profile and settings, user management, support
- **Data model:** users with student/lecturer profiles, departments, courses, enrollments

## Getting started

Requirements: Node 20+, pnpm, and a PostgreSQL database.

```bash
pnpm install
```

Create a `.env` file in the project root:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/next_lms"
JWT_SECRET="replace-with-a-long-random-string"
```

Set up the database and start the dev server:

```bash
npx prisma generate
npx prisma db push
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm build` | Production build |
| `pnpm start` | Run the production build |
| `pnpm lint` | Lint |

## Project structure

```
pages/          routes: auth pages, dashboard, API (auth, hello)
  api/auth/     login and register endpoints
components/     UI components (shadcn/ui)
contexts/       AuthContext
hooks/          reusable hooks
lib/            helpers, auth service, prisma client
prisma/         schema.prisma
styles/         global styles
```
