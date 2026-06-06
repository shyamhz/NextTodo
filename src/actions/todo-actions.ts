'use server';

import { auth } from "@/auth";
import { db } from "@/db";
import { todos } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { createTodoSchema, updateTodoSchema } from "@/schemas/todo";

export async function createTodoAction(formData: { title: string; description?: string | null }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, error: "Unauthorized access" };
    }

    const validated = createTodoSchema.safeParse(formData);
    if (!validated.success) {
      return { success: false, error: validated.error.issues[0].message };
    }

    const { title, description } = validated.data;
    const userId = parseInt(session.user.id, 10);

    const [newTodo] = await db.insert(todos).values({
      title,
      description: description || null,
      userId,
      completed: false,
    }).returning();

    revalidatePath("/todos");
    revalidatePath("/dashboard");
    revalidatePath("/stats");

    return { success: true, message: "Todo created", data: newTodo };
  } catch (error: any) {
    console.error("Failed to create todo:", error);
    return { success: false, error: error.message || "Something went wrong" };
  }
}

export async function updateTodoAction(
  id: number,
  formData: { title?: string; description?: string | null; completed?: boolean }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, error: "Unauthorized access" };
    }

    const validated = updateTodoSchema.safeParse(formData);
    if (!validated.success) {
      return { success: false, error: validated.error.issues[0].message };
    }

    const userId = parseInt(session.user.id, 10);

    const updatedTodo = await db.update(todos)
      .set({
        ...validated.data,
        description: validated.data.description === undefined ? undefined : (validated.data.description || null),
        updatedAt: new Date(),
      })
      .where(and(eq(todos.id, id), eq(todos.userId, userId)))
      .returning();

    if (updatedTodo.length === 0) {
      return { success: false, error: "Todo not found or unauthorized" };
    }

    revalidatePath("/todos");
    revalidatePath("/dashboard");
    revalidatePath("/stats");

    return { success: true, message: "Todo updated", data: updatedTodo[0] };
  } catch (error: any) {
    console.error("Failed to update todo:", error);
    return { success: false, error: error.message || "Something went wrong" };
  }
}

export async function deleteTodoAction(id: number) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, error: "Unauthorized access" };
    }

    const userId = parseInt(session.user.id, 10);

    const deletedTodo = await db.delete(todos)
      .where(and(eq(todos.id, id), eq(todos.userId, userId)))
      .returning();

    if (deletedTodo.length === 0) {
      return { success: false, error: "Todo not found or unauthorized" };
    }

    revalidatePath("/todos");
    revalidatePath("/dashboard");
    revalidatePath("/stats");

    return { success: true, message: "Todo deleted", data: deletedTodo[0] };
  } catch (error: any) {
    console.error("Failed to delete todo:", error);
    return { success: false, error: error.message || "Something went wrong" };
  }
}
