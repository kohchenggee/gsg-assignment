# GSG Assignment

A full-stack school management application built with an Nx monorepo. The application manages teachers and classes through a React frontend and a NestJS backend backed by PostgreSQL and Prisma.

## Live Application

- Frontend: https://gsg-assignment-web-fe.vercel.app/
- Backend Swagger: https://gsg-assignment-be.onrender.com/api/swagger

## Features

### Teachers

- View, add, and delete teachers
- GET and POST responses use public fields: `name`, `subject`, `email`, and `contactNumber`
- Delete teachers by email rather than an internal database ID
- Display subject labels from stored subject codes
- Show loading, empty, and API error states

### Classes

- View, add, and delete classes
- GET responses use `level`, `name`, and `formTeacher.name`
- POST responses use `level`, `name`, and `teacherEmail`
- Delete classes by class name rather than an internal database ID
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

- `id`, `email`, `name`, `contactNumber`, `subject`
- `createdAt`, `updatedAt`

### Class

- `id`, `level`, `name`, `teacherId`
- `createdAt`, `updatedAt`
- `teacher` relation

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/teachers` | List public teacher records |
| `POST` | `/api/teachers` | Create a teacher |
| `DELETE` | `/api/teachers/:email` | Delete a teacher by email |
| `GET` | `/api/classes` | List public class records |
| `POST` | `/api/classes` | Create a class by teacher email |
| `DELETE` | `/api/classes/:name` | Delete a class by name |

Class and teacher names/emails in DELETE URLs should be URL-encoded.

## Testing

- Frontend: Vitest and Testing Library
- Backend: Jest and NestJS service unit tests
- Backend e2e: Jest with PostgreSQL

```sh
pnpm nx test web-fe
pnpm nx test web-be
pnpm nx e2e web-be-e2e
```

Backend service tests mock Prisma and do not require a local database. E2E tests use the PostgreSQL service configured in CI.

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

## Deployment

- Frontend: Vercel with the Vite framework preset
- Backend: Render with the whole monorepo repository
- Database: Neon PostgreSQL
- Configure Vercel with `VITE_API_URL=https://gsg-assignment-be.onrender.com/api`
- Configure Render with `DATABASE_URL` and `CORS_ORIGINS=https://gsg-assignment-web-fe.vercel.app`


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


