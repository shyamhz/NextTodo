'use client';

import * as React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { Trash2, Edit3, Search, Loader2, Plus, Zap, Check } from "lucide-react";
import type { Todo } from "@/db/schema";

export default function InstantSearchPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  const [todos, setTodos] = React.useState<Todo[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [filter, setFilter] = React.useState("all");

  const [newTitle, setNewTitle] = React.useState("");
  const [newDescription, setNewDescription] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const [editingTodo, setEditingTodo] = React.useState<Todo | null>(null);
  const [editTitle, setEditTitle] = React.useState("");
  const [editDescription, setEditDescription] = React.useState("");
  const [isEditing, setIsEditing] = React.useState(false);

  const fetchTodos = async () => {
    try {
      const res = await fetch("/api/todos");
      const json = await res.json();
      if (json.success) {
        setTodos(json.data);
      } else {
        toast.error(json.message || "Failed to load tasks");
      }
    } catch (err) {
      toast.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (status === "authenticated") {
      fetchTodos();
    }
  }, [status]);

  const filteredTodos = React.useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (todo.description?.toLowerCase() || "").includes(searchTerm.toLowerCase());
      
      const matchesFilter = filter === "all" ||
        (filter === "completed" && todo.completed) ||
        (filter === "pending" && !todo.completed);

      return matchesSearch && matchesFilter;
    });
  }, [todos, searchTerm, filter]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      toast.error("Title is required");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle.trim(), description: newDescription.trim() || null }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Todo created successfully");
        setNewTitle("");
        setNewDescription("");
        setTodos((prev) => [...prev, json.data]);
      } else {
        toast.error(json.message || "Failed to create todo");
      }
    } catch (err) {
      toast.error("Error creating todo");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggle = async (todo: Todo) => {
    try {
      const res = await fetch(`/api/todos/${todo.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !todo.completed }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success(todo.completed ? "Task marked as pending" : "Task completed!");
        setTodos((prev) => prev.map((t) => (t.id === todo.id ? json.data : t)));
      } else {
        toast.error(json.message || "Failed to update todo");
      }
    } catch (err) {
      toast.error("Error updating todo");
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTodo) return;
    if (!editTitle.trim()) {
      toast.error("Title is required");
      return;
    }

    setIsEditing(true);
    try {
      const res = await fetch(`/api/todos/${editingTodo.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: editTitle.trim(), description: editDescription.trim() || null }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Todo updated successfully");
        setTodos((prev) => prev.map((t) => (t.id === editingTodo.id ? json.data : t)));
        setEditingTodo(null);
      } else {
        toast.error(json.message || "Failed to update todo");
      }
    } catch (err) {
      toast.error("Error updating todo");
    } finally {
      setIsEditing(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Todo deleted successfully");
        setTodos((prev) => prev.filter((t) => t.id !== id));
      } else {
        toast.error(json.message || "Failed to delete todo");
      }
    } catch (err) {
      toast.error("Error deleting todo");
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-foreground" />
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="space-y-8 py-1 animate-in fade-in duration-300">
      <div className="space-y-2 border-b border-border pb-6">
        <div className="inline-flex items-center space-x-1.5 border border-foreground bg-foreground px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-background rounded-xs">
          <Zap className="h-3 w-3" />
          <span>Real-time Workspace Querying</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground uppercase mt-2">Instant Search</h1>
        <p className="text-xs text-muted-foreground">
          Query, filter, and modify your tasks with sub-second responsive updates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card className="sticky top-20 border-border bg-card">
            <CardHeader className="p-4 border-b border-border">
              <CardTitle className="text-xs font-mono font-bold uppercase tracking-wider">Quick Task Addition</CardTitle>
              <CardDescription className="text-xs">Add items directly to your live list</CardDescription>
            </CardHeader>
            <form onSubmit={handleCreate}>
              <CardContent className="space-y-4 p-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Title</label>
                  <Input
                    placeholder="E.g. Check client-side states"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    disabled={isSubmitting}
                    required
                    className="h-8 text-xs font-mono"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Description</label>
                  <Input
                    placeholder="E.g. Verify input values"
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    disabled={isSubmitting}
                    className="h-8 text-xs font-mono"
                  />
                </div>
                <Button className="w-full text-xs font-mono uppercase tracking-wider h-9" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Plus className="mr-1.5 h-3.5 w-3.5" />
                  )}
                  Create Task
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
                placeholder="Real-time filter..."
                className="pl-8 h-8 text-xs font-mono"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex border border-border divide-x divide-border bg-white w-full sm:w-auto">
              {["all", "pending", "completed"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`flex-1 sm:flex-initial px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    filter === f
                      ? "bg-secondary text-secondary-foreground font-bold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {filteredTodos.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-border rounded-sm bg-white space-y-2">
              <div className="mx-auto h-4 w-4 bg-muted-foreground/30 rounded-none" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">No tasks found</h3>
              <p className="text-[10px] font-mono uppercase text-muted-foreground">
                Try typing a different name or checking other filter states.
              </p>
            </div>
          ) : (
            <div className="border border-border divide-y divide-border bg-white rounded-sm">
              {filteredTodos.map((todo) => (
                <div key={todo.id} className="p-3.5 flex items-start gap-4 justify-between transition-all hover:bg-muted/10">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <button
                      onClick={() => handleToggle(todo)}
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
                      onClick={() => handleDelete(todo.id)}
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
      </div>

      <Dialog
        isOpen={!!editingTodo}
        onClose={() => setEditingTodo(null)}
        title="Edit Task Details"
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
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
