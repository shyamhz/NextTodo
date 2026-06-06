'use server';

import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { registerSchema, RegisterInput } from "@/schemas/auth";
import { signOut } from "@/auth";

export async function registerAction(data: RegisterInput) {
  try {
    const parsed = registerSchema.safeParse(data);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0].message };
    }

    const { name, email, password } = parsed.data;

    const [existingUser] = await db.select().from(users).where(eq(users.email, email.toLowerCase().trim())).limit(1);
    if (existingUser) {
      return { success: false, error: "Email already registered" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.insert(users).values({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    });

    return { success: true, message: "Registration successful" };
  } catch (error: any) {
    console.error("Registration error:", error);
    return { success: false, error: "Something went wrong during registration" };
  }
}

export async function logoutAction() {
  await signOut();
}
