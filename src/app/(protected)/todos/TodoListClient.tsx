'use client';

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createTodoSchema, CreateTodoInput } from "@/schemas/todo";
import { createTodoAction, updateTodoAction, deleteTodoAction } from "@/actions/todo-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { Trash2, Edit3, Search, Loader2, Plus, Check } from "lucide-react";
import type { Todo } from "@/db/schema";

interface TodoListClientProps {
  initialTodos: Todo[];
  currentSearch: string;
  currentFilter: string;
}

export function TodoListClient({ initialTodos, currentSearch, currentFilter }: TodoListClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchValue, setSearchValue] = React.useState(currentSearch);
  const [isPending, startTransition] = React.useTransition();

  const [editingTodo, setEditingTodo] = React.useState<Todo | null>(null);
  const [editTitle, setEditTitle] = React.useState("");
  const [editDescription, setEditDescription] = React.useState("");
  const [isEditing, setIsEditing] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateTodoInput>({
    resolver: zodResolver(createTodoSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const updateUrlParams = (search: string, filter: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (search.trim()) {
      params.set("q", search.trim());
    } else {
      params.delete("q");
    }
    params.set("filter", filter);
    
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  React.useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchValue !== currentSearch) {
        updateUrlParams(searchValue, currentFilter);
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  const onCreateTodo = async (data: CreateTodoInput) => {
    try {
      const result = await createTodoAction(data);
      if (result.success) {
        toast.success(result.message || "Todo created");
        reset();
      } else {
        toast.error(result.error || "Failed to create todo");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  const onToggleTodo = async (todo: Todo) => {
    try {
      const result = await updateTodoAction(todo.id, { completed: !todo.completed });
      if (result.success) {
        toast.success(todo.completed ? "Task marked as pending" : "Task completed!");
      } else {
        toast.error(result.error || "Failed to update task");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  const onEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTodo) return;
    if (!editTitle.trim()) {
      toast.error("Title is required");
      return;
    }

    setIsEditing(true);
    try {
      const result = await updateTodoAction(editingTodo.id, {
        title: editTitle.trim(),
        description: editDescription.trim() || null,
      });

      if (result.success) {
        toast.success("Todo updated");
        setEditingTodo(null);
      } else {
        toast.error(result.error || "Failed to update todo");
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setIsEditing(false);
    }
  };

  const onDeleteTodo = async (id: number) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      const result = await deleteTodoAction(id);
      if (result.success) {
        toast.success("Todo deleted");
      } else {
        toast.error(result.error || "Failed to delete todo");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <Card className="sticky top-20 border-border bg-card">
          <CardHeader className="p-4 border-b border-border">
            <CardTitle className="text-xs font-mono font-bold uppercase tracking-wider">Create New Task</CardTitle>
            <CardDescription className="text-xs">Add a task to your checklist</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit(onCreateTodo)}>
            <CardContent className="space-y-4 p-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Title</label>
                <Input
                  placeholder="Review landing page design"
                  disabled={isSubmitting}
                  {...register("title")}
                  className="h-8 text-xs font-mono"
                />
                {errors.title && (
                  <p className="text-xs text-destructive font-mono uppercase tracking-wider">{errors.title.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Description (Optional)</label>
                <Input
                  placeholder="Check margins and fonts in light mode"
                  disabled={isSubmitting}
                  {...register("description")}
                  className="h-8 text-xs font-mono"
                />
                {errors.description && (
                  <p className="text-xs text-destructive font-mono uppercase tracking-wider">{errors.description.message}</p>
                )}
              </div>
              <Button className="w-full text-xs font-mono uppercase tracking-wider h-9" type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                )}
                Add Task
              </Button>
            </CardContent>
          </form>
        </Card>
      </div>

      <div className="lg:col-span-2 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              className="pl-8 h-8 text-xs font-mono"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>

          <div className="flex border border-border divide-x divide-border bg-white w-full sm:w-auto">
            {["all", "pending", "completed"].map((f) => (
              <button
                key={f}
                onClick={() => updateUrlParams(searchValue, f)}
                className={`flex-1 sm:flex-initial px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  currentFilter === f
                    ? "bg-secondary text-secondary-foreground font-bold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {initialTodos.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-border rounded-sm bg-white space-y-2">
            <div className="mx-auto h-4 w-4 bg-muted-foreground/30 rounded-none" />
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">No tasks logged</h3>
            <p className="text-[10px] font-mono uppercase text-muted-foreground">
              {searchValue.trim() || currentFilter !== "all"
                ? "Modify filter parameters or query inputs"
                : "Awaiting task creation via log forms"}
            </p>
          </div>
        ) : (
          <div className="border border-border divide-y divide-border bg-white rounded-sm">
            {initialTodos.map((todo) => (
              <div key={todo.id} className="p-3.5 flex items-start gap-4 justify-between transition-all hover:bg-muted/10">
                <div className="flex items-start gap-3.5 min-w-0">
                  <button
                    onClick={() => onToggleTodo(todo)}
                    className="mt-0.5 text-foreground hover:text-muted-foreground transition-colors cursor-pointer shrink-0"
                  >
                    {todo.completed ? (
                      <div className="h-4.5 w-4.5 border border-foreground bg-foreground text-background flex items-center justify-center rounded-xs">
                        <Check className="h-3 w-3" />
                      </div>
                    ) : (
                      <div className="h-4.5 w-4.5 border border-border bg-transparent hover:border-foreground rounded-xs transition-colors" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <h4
                      className={`font-semibold text-sm truncate ${
                        todo.completed ? "line-through text-muted-foreground font-normal" : "text-foreground"
                      }`}
                    >
                      {todo.title}
                    </h4>
                    {todo.description && (
                      <p
                        className={`text-xs mt-0.5 truncate ${
                          todo.completed ? "text-slate-400" : "text-muted-foreground"
                        }`}
                      >
                        {todo.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <Badge variant={todo.completed ? "success" : "warning"}>
                    {todo.completed ? "completed" : "pending"}
                  </Badge>
                  <button
                    onClick={() => {
                      setEditingTodo(todo);
                      setEditTitle(todo.title);
                      setEditDescription(todo.description || "");
                    }}
                    className="p-1 border border-border rounded-sm text-muted-foreground hover:border-foreground hover:text-foreground transition-all cursor-pointer bg-white"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteTodo(todo.id)}
                    className="p-1 border border-border rounded-sm text-muted-foreground hover:border-red-600 hover:text-red-600 transition-all cursor-pointer bg-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog
        isOpen={!!editingTodo}
        onClose={() => setEditingTodo(null)}
        title="Edit Task Details"
      >
        <form onSubmit={onEditSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Task Title</label>
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              disabled={isEditing}
              required
              className="h-8 text-xs font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Description</label>
            <Input
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              disabled={isEditing}
              className="h-8 text-xs font-mono"
            />
          </div>
          <div className="flex justify-end space-x-2 pt-2 border-t border-border mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditingTodo(null)}
              disabled={isEditing}
              className="text-xs font-mono uppercase tracking-wider h-8 px-4"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isEditing} className="text-xs font-mono uppercase tracking-wider h-8 px-4">
              {isEditing && <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />}
              Save Changes
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
