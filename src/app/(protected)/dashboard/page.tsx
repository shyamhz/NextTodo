import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { todos } from "@/db/schema";
import { eq } from "drizzle-orm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckSquare, ListChecks, Calendar, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/auth/login");
  }

  const userId = parseInt(session.user.id, 10);

  const userTodos = await db.select().from(todos).where(eq(todos.userId, userId));
  
  const total = userTodos.length;
  const completed = userTodos.filter((t) => t.completed).length;
  const pending = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="space-y-8 py-1 animate-in fade-in duration-300">
      {/* Greeting Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-2 border-black pb-6">
        <div>
          <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-1 border-2 border-black bg-yellow-100 shadow-brutal-sm">[ SYSTEM ACTIVE ]</span>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground uppercase mt-2">
            Welcome, {session.user?.name}
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Overview metrics and current workspace data logs.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 bg-black text-white border-2 border-black self-start sm:self-center">
          <Calendar className="w-3.5 h-3.5" />
          <span>{new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-2 border-black shadow-brutal-sm hover:shadow-brutal transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 p-4 border-b-2 border-black">
            <CardTitle className="text-[10px] font-mono font-bold text-black uppercase tracking-wider">Total Tasks</CardTitle>
            <ListChecks className="h-4 w-4 text-black" />
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-mono font-bold tracking-tight">{total}</div>
            <p className="text-[9px] font-mono uppercase text-muted-foreground mt-1">Logged checklist entries</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-black shadow-brutal-sm hover:shadow-brutal transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 p-4 border-b-2 border-black">
            <CardTitle className="text-[10px] font-mono font-bold text-black uppercase tracking-wider">Completed</CardTitle>
            <CheckSquare className="h-4 w-4 text-black" />
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-mono font-bold tracking-tight text-black">{completed}</div>
            <p className="text-[9px] font-mono uppercase text-muted-foreground mt-1">{completionRate}% success rate</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-black shadow-brutal-sm hover:shadow-brutal transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 p-4 border-b-2 border-black">
            <CardTitle className="text-[10px] font-mono font-bold text-black uppercase tracking-wider">Pending</CardTitle>
            <Clock className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-mono font-bold tracking-tight text-amber-600">{pending}</div>
            <p className="text-[9px] font-mono uppercase text-black mt-1">Requiring active attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Main dashboard navigation */}
      <Card className="border-2 border-black shadow-brutal">
        <CardHeader className="p-4 border-b-2 border-black">
          <CardTitle className="text-[10px] font-mono font-bold uppercase tracking-wider">Workspace Access Points</CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            Direct routing to checklist management board and realtime querying utility.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 flex flex-col sm:flex-row gap-3 bg-muted/30">
          <Link href="/todos" className="flex-1">
            <Button className="w-full flex items-center justify-center py-5 text-xs font-mono uppercase tracking-wider" size="default">
              Open Task Board
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </Link>
          <Link href="/todos/client-search" className="flex-1">
            <Button variant="outline" className="w-full flex items-center justify-center py-5 text-xs font-mono uppercase tracking-wider" size="default">
              Open Instant Search
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
