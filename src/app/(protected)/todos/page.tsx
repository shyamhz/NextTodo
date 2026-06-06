import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { todos } from "@/db/schema";
import { eq, and, ilike } from "drizzle-orm";
import { TodoListClient } from "./TodoListClient";

export const dynamic = "force-dynamic";

export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; filter?: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/auth/login");
  }

  const userId = parseInt(session.user.id, 10);
  const { q = "", filter = "all" } = await searchParams;

  let queryConditions = [eq(todos.userId, userId)];

  if (q.trim()) {
    queryConditions.push(ilike(todos.title, `%${q.trim()}%`));
  }

  if (filter === "completed") {
    queryConditions.push(eq(todos.completed, true));
  } else if (filter === "pending") {
    queryConditions.push(eq(todos.completed, false));
  }

  const userTodos = await db
    .select()
    .from(todos)
    .where(and(...queryConditions))
    .orderBy(todos.createdAt);

  return (
    <div className="space-y-6 py-1">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Task Board</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage your personal checklist and edit items in real-time.
        </p>
      </div>

      <TodoListClient initialTodos={userTodos} currentSearch={q} currentFilter={filter} />
    </div>
  );
}
