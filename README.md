# GSG Assignment

A full-stack school management application built with an Nx monorepo. The application manages teachers and classes through a React frontend and a NestJS backend backed by PostgreSQL and Prisma.

## Live Application

- Frontend: https://gsg-assignment-web-fe.vercel.app/
- Backend Swagger: https://gsg-assignment-be.onrender.com/api/swagger

## Features

### Teachers

- View, add, and delete teachers
- Display subject labels from stored subject codes
- Show loading, empty, and API error states

### Classes

- View, add, and delete classes
- Select Primary 1 to Primary 6 class levels
- Select a form teacher from the teachers API
- Navigate to Add Teacher when no teachers exist
- Show loading, empty, and API error states

## Tech Stack

- Frontend: React 19, TypeScript, Vite, Material UI, React Router, TanStack React Query, and Zustand
- Backend: NestJS, Prisma ORM, PostgreSQL, Prisma Pg adapter, Swagger, and class-validator
- Deployment: Vercel, Render, and Neon PostgreSQL
- CI: GitHub Actions with Nx
- Package manager: pnpm

## Project Structure

```text
apps/
  web-fe/       React frontend
  web-be/       NestJS backend
  web-be-e2e/   Backend Jest e2e tests
libs/
  api/database/ Prisma service and generated client
prisma/
  schema.prisma
  migrations/
```

## Database Models

### Teacher

- `id`, `email`, `name`, `number`, `subject`
- `createdAt`, `updatedAt`

### Class

- `id`, `level`, `name`, `teacherId`
- `createdAt`, `updatedAt`
- `teacher` relation

## Local Development

```sh
pnpm install
pnpm db:up
```

Generate Prisma and deploy migrations:

```sh
DATABASE_URL='postgresql://postgres:password123@localhost:5432/mydb' pnpm prisma generate
DATABASE_URL='postgresql://postgres:password123@localhost:5432/mydb' pnpm prisma migrate deploy
```

Start the applications:

```sh
pnpm dev:be
pnpm dev:fe
```

Local URLs:

- Frontend: `http://localhost:4200`
- Backend: `http://localhost:3000/api`
- Swagger: `http://localhost:3000/api/swagger`

## Environment Variables

### Frontend

```text
VITE_API_URL=http://localhost:3000/api
```

Production:

```text
VITE_API_URL=https://gsg-assignment-be.onrender.com/api
```

### Backend

```text
DATABASE_URL=<PostgreSQL connection string>
CORS_ORIGINS=https://gsg-assignment-web-fe.vercel.app
PORT=3000
```

## Useful Commands

```sh
pnpm nx build web-fe
pnpm nx build web-be
pnpm nx test web-fe
pnpm nx test web-be
pnpm nx typecheck web-fe
pnpm nx typecheck web-be
pnpm nx e2e web-be-e2e
pnpm nx graph
```


