import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { todos } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { updateTodoSchema } from "@/schemas/todo";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access", error: { code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const { id: idParam } = await params;
    const id = parseInt(idParam, 10);
    if (isNaN(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID", error: { code: "BAD_REQUEST" } },
        { status: 400 }
      );
    }

    const userId = parseInt(session.user.id, 10);
    const [todo] = await db
      .select()
      .from(todos)
      .where(and(eq(todos.id, id), eq(todos.userId, userId)))
      .limit(1);

    if (!todo) {
      return NextResponse.json(
        { success: false, message: "Todo not found", error: { code: "NOT_FOUND" } },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: todo,
    });
  } catch (error: any) {
    console.error("API GET single error:", error);
    return NextResponse.json(
      { success: false, message: "Server error", error: { message: error.message } },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access", error: { code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const { id: idParam } = await params;
    const id = parseInt(idParam, 10);
    if (isNaN(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID", error: { code: "BAD_REQUEST" } },
        { status: 400 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const validated = updateTodoSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        { success: false, message: "Validation error", error: validated.error.format() },
        { status: 400 }
      );
    }

    const userId = parseInt(session.user.id, 10);

    const updatedTodo = await db
      .update(todos)
      .set({
        ...validated.data,
        description: validated.data.description === undefined ? undefined : (validated.data.description || null),
        updatedAt: new Date(),
      })
      .where(and(eq(todos.id, id), eq(todos.userId, userId)))
      .returning();

    if (updatedTodo.length === 0) {
      return NextResponse.json(
        { success: false, message: "Todo not found or unauthorized", error: { code: "NOT_FOUND" } },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Todo updated",
      data: updatedTodo[0],
    });
  } catch (error: any) {
    console.error("API PATCH error:", error);
    return NextResponse.json(
      { success: false, message: "Server error", error: { message: error.message } },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access", error: { code: "UNAUTHORIZED" } },
        { status: 401 }
      );
    }

    const { id: idParam } = await params;
    const id = parseInt(idParam, 10);
    if (isNaN(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID", error: { code: "BAD_REQUEST" } },
        { status: 400 }
      );
    }

    const userId = parseInt(session.user.id, 10);
    const deletedTodo = await db
      .delete(todos)
      .where(and(eq(todos.id, id), eq(todos.userId, userId)))
      .returning();

    if (deletedTodo.length === 0) {
      return NextResponse.json(
        { success: false, message: "Todo not found or unauthorized", error: { code: "NOT_FOUND" } },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Todo deleted",
      data: deletedTodo[0],
    });
  } catch (error: any) {
    console.error("API DELETE error:", error);
    return NextResponse.json(
      { success: false, message: "Server error", error: { message: error.message } },
      { status: 500 }
    );
  }
}
