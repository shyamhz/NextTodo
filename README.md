# NextTodo — Neo-Brutalist Todo Application

**Live Demo**: [https://nexttodo.shyamhz.dev](https://nexttodo.shyamhz.dev)

A production-grade Next.js Todo application built with neo-brutalist design aesthetics—bold black borders, hard offset shadows, and raw functional styling. Demonstrates SSR, SSG, ISR, CSR, API Routes, and Server Actions.

---

## Design Philosophy

NextTodo embraces **neo-brutalist web design**:

- **Bold black borders** — Every element is defined by thick 2-4px black strokes
- **Hard offset shadows** — No blur, just `4px 4px 0 #000` for instant depth
- **Raw functional aesthetic** — No gradients, no decoration, pure purpose
- **High contrast palette** — Black, cream (`#F5F5DC`), amber (`#FF0000`), yellow

The design prioritizes **clarity over decoration**—every element serves a function.

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Database | PostgreSQL (Docker) |
| ORM | Drizzle ORM + Drizzle Kit |
| Auth | NextAuth v5 (Credentials) |
| Validation | Zod + React Hook Form |
| Styling | Tailwind CSS v4 |
| Notifications | Sonner |

---

## Features

### Core
- **Authentication**: Secure registration, login, logout with bcrypt password hashing
- **Task Management**: Create, edit, toggle completion, delete todos
- **Real-time Search**: Client-side filtering with instant feedback
- **Public Stats**: Aggregated platform metrics

### Rendering Strategies Demonstrated

| Strategy | Route | Description |
|----------|-------|-------------|
| **SSG** | `/`, `/about` | Static pages built at compile time |
| **SSR** | `/dashboard`, `/todos` | Server-rendered on every request |
| **ISR** | `/stats` | Revalidates every 60 seconds |
| **CSR** | `/todos/client-search` | Client-side data fetching |

---

## API Routes

### Authentication
- `POST /api/auth/[...nextauth]` — NextAuth handlers

### Todos
- `GET /api/todos` — Get current user's todos
- `POST /api/todos` — Create todo
- `GET /api/todos/[id]` — Get specific todo
- `PATCH /api/todos/[id]` — Update todo
- `DELETE /api/todos/[id]` — Delete todo

---

## Installation

### Prerequisites
- Node.js 18+
- Docker (for PostgreSQL)
- pnpm

### Setup

1. **Clone and install dependencies**
```bash
git clone https://github.com/PallabDev/Next-Js-Practice.git
cd Next-Js-Practice
pnpm install
```

2. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your values:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/nexttodo
AUTH_SECRET=your_generated_secret_at_least_32_chars
AUTH_TRUST_HOST=true
AUTH_URL=http://localhost:3000
```

3. **Generate a secret**
```bash
openssl rand -base64 32
```

4. **Start PostgreSQL via Docker**
```bash
docker compose up -d
```

5. **Generate and push database schema**
```bash
pnpm db:generate
pnpm db:migrate
```

6. **Run development server**
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── actions/                  # Server Actions
│   ├── auth-actions.ts       # register, logout
│   └── todo-actions.ts       # create, update, delete todos
├── app/
│   ├── (marketing)/          # Public pages
│   │   ├── about/            # SSG about page
│   │   ├── auth/             # Login & register
│   │   ├── page.tsx          # SSG landing page
│   │   └── stats/            # ISR stats page
│   ├── (protected)/          # Auth-protected pages
│   │   ├── dashboard/        # SSR dashboard
│   │   └── todos/            # SSR todos + CSR search
│   ├── api/
│   │   ├── auth/             # NextAuth route
│   │   └── todos/            # REST API
│   ├── globals.css           # Design system
│   └── layout.tsx            # Root layout
├── components/
│   ├── ui/                   # shadcn-inspired primitives
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── input.tsx
│   ├── footer.tsx
│   ├── mobile-sidebar.tsx
│   ├── navbar.tsx
│   └── providers.tsx
├── db/
│   ├── index.ts              # Drizzle client
│   ├── schema.ts             # Database schema
│   └── migrations/           # Drizzle migrations
├── lib/
│   └── utils.ts              # cn() helper
├── schemas/
│   ├── auth.ts               # Login/register schemas
│   └── todo.ts               # Todo schemas
└── types/
    └── next-auth.d.ts        # Auth type extensions
```

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `AUTH_SECRET` | NextAuth session secret (min 32 chars) | Yes |
| `AUTH_TRUST_HOST` | Trust the host for production | Yes |
| `AUTH_URL` | Production URL for auth callbacks | Production |

---

## Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Production build
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm db:generate  # Generate Drizzle migrations
pnpm db:migrate   # Push schema to database
pnpm db:studio    # Open Drizzle Studio
```

---

## License

MIT