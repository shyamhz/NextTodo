import { z } from 'zod';

export const createTodoSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }).max(100, { message: "Title must be 100 characters or less" }),
  description: z.string().max(500, { message: "Description must be 500 characters or less" }).optional().nullable(),
});

export const updateTodoSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }).max(100, { message: "Title must be 100 characters or less" }).optional(),
  description: z.string().max(500, { message: "Description must be 500 characters or less" }).optional().nullable(),
  completed: z.boolean().optional(),
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
