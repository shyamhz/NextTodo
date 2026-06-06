import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { todos } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createTodoSchema } from "@/schemas/todo";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access", error: { code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const userId = parseInt(session.user.id, 10);
    const userTodos = await db
      .select()
      .from(todos)
      .where(eq(todos.userId, userId))
      .orderBy(todos.createdAt);

    return NextResponse.json({
      success: true,
      data: userTodos,
    });
  } catch (error: any) {
    console.error("API GET error:", error);
    return NextResponse.json(
      { success: false, message: "Database failure", error: { message: error.message } },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access", error: { code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const validated = createTodoSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        { success: false, message: "Validation error", error: validated.error.format() },
        { status: 400 }
      );
    }

    const { title, description } = validated.data;
    const userId = parseInt(session.user.id, 10);

    const [newTodo] = await db.insert(todos).values({
      title,
      description: description || null,
      userId,
      completed: false,
    }).returning();

    return NextResponse.json({
      success: true,
      message: "Todo created",
      data: newTodo,
    }, { status: 201 });
  } catch (error: any) {
    console.error("API POST error:", error);
    return NextResponse.json(
      { success: false, message: "Server error", error: { message: error.message } },
      { status: 500 }
    );
  }
}
