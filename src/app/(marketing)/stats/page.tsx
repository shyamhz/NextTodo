import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CheckSquare, Percent } from "lucide-react";
import { db } from "@/db";
import { users, todos } from "@/db/schema";
import { sql, eq } from "drizzle-orm";

export const revalidate = 60;

export default async function StatsPage() {
  const [userCountRes] = await db.select({ count: sql<number>`count(*)` }).from(users);
  const [todoCountRes] = await db.select({ count: sql<number>`count(*)` }).from(todos);
  const [completedCountRes] = await db.select({ count: sql<number>`count(*)` }).from(todos).where(eq(todos.completed, true));
  
  const userCount = Number(userCountRes?.count || 0);
  const todoCount = Number(todoCountRes?.count || 0);
  const completedCount = Number(completedCountRes?.count || 0);
  const pendingCount = todoCount - completedCount;
  const completionRate = todoCount > 0 ? Math.round((completedCount / todoCount) * 100) : 0;

  return (
    <div className="space-y-8 max-w-2xl mx-auto py-6 animate-in fade-in duration-500">
      <div className="space-y-2 border-b border-border pb-4">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">[ 03 / PUBLIC STATISTICS ]</span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground uppercase">Global Milestones</h1>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Aggregated platform metrics representing checked items, active workspace counts, and registry figures.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="shadow-brutal-sm hover:shadow-brutal transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 p-4">
            <CardTitle className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">Members</CardTitle>
            <Users className="h-3.5 w-3.5 text-foreground" />
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-mono font-bold tracking-tight">{userCount}</div>
            <p className="text-[9px] font-mono uppercase text-muted-foreground mt-1.5">Checklist creators</p>
          </CardContent>
        </Card>

        <Card className="shadow-brutal-sm hover:shadow-brutal transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 p-4">
            <CardTitle className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">Total Tasks</CardTitle>
            <CheckSquare className="h-3.5 w-3.5 text-foreground" />
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-mono font-bold tracking-tight">{todoCount}</div>
            <p className="text-[9px] font-mono uppercase text-muted-foreground mt-1.5">Registered goals</p>
          </CardContent>
        </Card>

        <Card className="bg-amber-100 border-2 border-black shadow-brutal-sm hover:shadow-brutal">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 p-4">
            <CardTitle className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 font-bold">Completed</CardTitle>
            <CheckSquare className="h-3.5 w-3.5 text-emerald-600" />
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-mono font-bold tracking-tight text-emerald-600">{completedCount}</div>
            <p className="text-[9px] font-mono uppercase text-emerald-700/80 mt-1.5">{pendingCount} active items</p>
          </CardContent>
        </Card>

        <Card className="bg-yellow-100 border-2 border-black shadow-brutal-sm hover:shadow-brutal">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 p-4">
            <CardTitle className="text-[10px] font-mono uppercase tracking-wider text-black font-bold">Success Rate</CardTitle>
            <Percent className="h-3.5 w-3.5 text-black" />
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-3xl font-mono font-bold tracking-tight text-black">{completionRate}%</div>
            <p className="text-[9px] font-mono uppercase text-muted-foreground mt-1.5">Completed ratio</p>
          </CardContent>
        </Card>
      </div>

      <div className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground text-center border-t border-border pt-6">
        System Node Status: Static compilation / Refresh: 60s
      </div>
    </div>
  );
}
