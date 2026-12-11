# Next LMS

A school group project for managing courses, assignments, grades, and communication. It has dashboards for students, lecturers, and admins. I contributed to UI/UX design.

The project uses Next.js, TypeScript, Prisma, PostgreSQL, and Tailwind CSS. The Pages Router handles the dashboards and API routes.

## Run locally

Use Node.js, pnpm, and a local PostgreSQL database. Install dependencies with `pnpm install`, then set the database URL and your own JWT signing secret in a local `.env` file.

```dotenv
DATABASE_URL="postgresql://user:password@localhost:5432/next_lms"
JWT_SECRET="replace-with-your-local-secret"
```

```sh
pnpm exec prisma generate
pnpm exec prisma db push
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Repository structure

- `pages/` contains dashboard, authentication, and API routes.
- `components/` and `styles/` contain the interface.
- `prisma/` contains the database schema.
