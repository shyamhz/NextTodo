# NextTodo - Full-Stack Next.js Todo MVP

A production-quality MVP Todo Application demonstrating core Next.js 15 App Router concepts including SSR, SSG, ISR, CSR, API Routes, Server Actions, NextAuth v5 credentials-based authentication, and Drizzle ORM over PostgreSQL.

---

## Technical Overview

NextTodo is built to showcase standard React and Next.js paradigms for full-stack applications. The UI is designed with a premium, clean light SaaS theme inspired by Vercel, Linear, and Notion.

---

## Features

- **Authentication**: Secure registration, login, and logout flow using NextAuth v5 credentials strategy and `bcryptjs` password hashing.
- **Task Management**: Create, edit details, toggle completion status, and delete tasks.
- **Real-Time Client-Side Demo**: Real-time filtering, searching, and mutating on state components.
- **REST CRUD API**: Standard REST endpoints for programmatic operations.
- **Platform Analytics**: Global counts aggregated using ISR (Incremental Static Regeneration).

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (Dockerized container)
- **ORM**: Drizzle ORM & Drizzle Kit
- **Authentication**: NextAuth v5 (Auth.js) Credentials Provider & bcryptjs
- **Validation**: Zod
- **Form Management**: React Hook Form with Zod Resolver
- **Styles**: Tailwind CSS v4
- **Toast Notifications**: Sonner

---

## Installation & Setup

Follow these steps to run the application locally:

### 1. Configure Environment Variables
Copy `.env.example` to `.env` and adjust the variables if needed:
```bash
cp .env.example .env
```
Ensure `AUTH_SECRET` is set to a secure string (minimum 32 characters).

### 2. Launch PostgreSQL via Docker
Initialize the postgres database service:
```bash
docker compose up -d
```
This spawns a PostgreSQL container mapped to port `5432` with username `pg`, password `pg`, and database `pg`.

### 3. Generate & Run Database Migrations
Initialize the tables on the Postgres container:
```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

### 4. Run Development Server
Install npm packages and spin up the next dev server:
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Folder Structure

```text
src/
├── actions/             # Server Actions (use server directive mutations)
│   ├── auth-actions.ts  # registerAction, logoutAction
│   └── todo-actions.ts  # createTodoAction, updateTodoAction, deleteTodoAction
├── app/
│   ├── about/           # Static About Page (SSG)
│   ├── api/             # REST Endpoints
│   │   ├── auth/        # NextAuth handlers route
│   │   └── todos/       # GET/POST todos and GET/PATCH/DELETE by ID
│   ├── auth/            # Login and Register pages
│   ├── dashboard/       # SSR User Dashboard Page
│   ├── stats/           # ISR Public Analytics Page
│   ├── todos/           # SSR Todos Page & Client-Side CSR search demo
│   ├── globals.css      # CSS variables & Tailwind v4 theme mapping
│   ├── layout.tsx       # Root layout and Providers wrap
│   └── page.tsx         # SSG Marketing Landing Page
├── components/          # Reusable components (ui/, navbar, footer)
├── db/                  # Database connections and migrations
├── hooks/               # Custom React hooks
├── lib/                 # Core utility helpers (cn)
├── schemas/             # Input validation schemas (Zod)
└── types/               # Type definitions & extensions
```

---

## App Routes

| Path | Rendering Strategy | Description | Access |
|---|---|---|---|
| `/` | **SSG** (Static Site Generation) | Marketing homepage with Hero, Features, CTA. | Public |
| `/about` | **SSG** (Static Site Generation) | Explains project architecture & concepts. | Public |
| `/stats` | **ISR** (Revalidate: 60s) | Aggregates user and todo stats platform-wide. | Public |
| `/dashboard` | **SSR** (Server-Side Rendering) | Greeting, user metrics, and links. | Private |
| `/todos` | **SSR** (Server-Side Rendering) | Main board to create, edit, and toggle tasks. | Private |
| `/todos/client-search` | **CSR** (Client-Side Rendering) | Real-time filters querying the REST API. | Private |
| `/auth/login` | **CSR** (Client-Side Form) | NextAuth login interface. | Public |
| `/auth/register` | **CSR** (Client-Side Form) | Account creation form utilizing Zod validation. | Public |

---

## Rendering Strategies Explained

- **SSG (Static Site Generation)**: Pages are compiled into flat static HTML at build time. Used for `/` and `/about` since they serve fixed marketing content, loading instantly.
- **SSR (Server-Side Rendering)**: Pages are generated on-demand dynamically on the server on every request. Used for `/dashboard` and `/todos` to fetch fresh, user-specific data and query database states before sending HTML.
- **ISR (Incremental Static Regeneration)**: Page is built statically but rebuilt in the background on a timer. Used for `/stats` (with `export const revalidate = 60`) to serve cached metrics without overloading database counts on every page request.
- **CSR (Client-Side Rendering)**: Browser retrieves the HTML shell, then React fetches data asynchronously (via `/api/todos`) and manages searching, filtering, and mutations entirely in browser state. Used for `/todos/client-search`.

---

## REST API Routes vs Server Actions

### API Routes (REST)
Located under `app/api/`. Used for external consumption and standard programmatic integrations.
- **GET `/api/todos`**: Retrieves current session user's todos.
- **POST `/api/todos`**: Creates a todo. Body: `{ title, description }`.
- **GET `/api/todos/[id]`**: Retrieves details for a specific todo.
- **PATCH `/api/todos/[id]`**: Updates fields. Body: `{ title?, description?, completed? }`.
- **DELETE `/api/todos/[id]`**: Removes a specific todo record.

### Server Actions
Located in `src/actions/` (marked with `use server`). Called directly by React form actions or button click handlers without using browser `fetch()`. When finished, they invoke `revalidatePath()` to refresh server cache and trigger a visual update without state-sync boilerplate.
- `createTodoAction` (used by forms)
- `updateTodoAction` (used for inline edits and status toggling)
- `deleteTodoAction` (used by delete buttons)

---

## Assignment Concepts Covered

- [x] Next.js App Router (Layouts & nested routing directories)
- [x] File-based routing (pages, layouts, dynamic parameters)
- [x] Multiple rendering paradigms (SSG, SSR, ISR, CSR)
- [x] REST API Routes (GET, POST, PATCH, DELETE)
- [x] Server Actions (`"use server"` mutations & `revalidatePath()`)
- [x] PostgreSQL & Drizzle ORM (Schemas, migrations, relationships)
- [x] Authentication (NextAuth v5 credentials, bcryptjs encryption)
- [x] Tailwind CSS v4 & shadcn-inspired components (Light theme, Notion-inspired)
- [x] Form Validation (Zod schemas with React Hook Form)
- [x] Toast Feedback (Sonner popups)

---

## Limitations

- **Session Strategy**: Using JWT cookies for credentials logins is robust, but does not support database session blacklisting out-of-the-box.
- **Pagination**: The GET routes fetch the user's entire task list, which should be paginated if volume scales.

---

## Future Improvements

- Add database adapters to support Google/GitHub OAuth logins.
- Introduce priorities, categories, and deadlines to todo items.
- Implement sorting filters (by date created, date updated, alphabetical).
