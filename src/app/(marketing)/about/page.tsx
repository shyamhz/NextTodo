import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleDot, Command, ChevronRight } from "lucide-react";

export const dynamic = "force-static";

export default function AboutPage() {
  return (
    <div className="space-y-8 max-w-2xl mx-auto py-6 animate-in fade-in duration-500">
      <div className="space-y-2 border-b-2 border-black pb-4">
        <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-1 border-2 border-black bg-yellow-100 shadow-brutal-sm">[ 02 / DESIGN PHILOSOPHY ]</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground uppercase">Structural Focus</h1>
        <p className="text-xs text-muted-foreground leading-relaxed">
          NextTodo is built on neo-brutalist design principles—bold black borders, hard offset shadows, and raw functional aesthetics that prioritize task clarity over decoration.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <Card className="border-2 border-black shadow-brutal hover:shadow-brutal-lg transition-all">
          <CardHeader className="p-4 flex flex-row items-center space-x-3 space-y-0 pb-2 border-b-2 border-black">
            <div className="p-2 bg-black text-white animate-pulse">
              <Command className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold uppercase tracking-tight">Neo-Brutalist Grid System</CardTitle>
              <CardDescription className="text-[10px] font-mono uppercase">Bold Borders + Hard Shadows</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-0 text-xs text-muted-foreground leading-relaxed">
            By embracing thick borders, hard shadows, and stark contrast, NextTodo creates a workspace with zero cognitive overhead. Every element is purposeful—checklists remain clean, bold, and scannable.
          </CardContent>
        </Card>

        <Card className="border-2 border-black shadow-brutal hover:shadow-brutal-lg transition-all">
          <CardHeader className="p-4 flex flex-row items-center space-x-3 space-y-0 pb-2 border-b-2 border-black">
            <div className="p-2 bg-black text-white">
              <CircleDot className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold uppercase tracking-tight">Optimized Reactivity</CardTitle>
              <CardDescription className="text-[10px] font-mono uppercase">Immediate Client Mutations</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-0 text-xs text-muted-foreground leading-relaxed">
            Every checklist interaction (creating, editing, deleting, or checking off items) processes locally instantly. Data synchronization occurs silently in the background, ensuring you never wait on network requests.
          </CardContent>
        </Card>
      </div>

      <div className="pt-4">
        <details className="group border-2 border-black bg-muted/40 p-4 transition-all shadow-brutal-sm [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex items-center justify-between font-bold text-[10px] font-mono text-black uppercase tracking-wider cursor-pointer select-none">
            <span>System Architecture Specifications (Expand)</span>
            <ChevronRight className="h-3.5 w-3.5 transition-transform group-open:rotate-90 text-muted-foreground" />
          </summary>
          
          <div className="mt-4 pt-4 border-t-2 border-black space-y-3 text-[11px] font-mono text-black leading-relaxed animate-in fade-in duration-300">
            <p>
              <strong>SSG (Static Site Generation):</strong> The About and Landing pages are built at compile-time as flat HTML files, using <code>export const dynamic = "force-static"</code>.
            </p>
            <p>
              <strong>SSR (Server-Side Rendering):</strong> The Task Board (<code>/todos</code>) and Overview (<code>/dashboard</code>) fetch user records dynamically on the server on every request.
            </p>
            <p>
              <strong>ISR (Incremental Static Regeneration):</strong> The Public Stats page (<code>/stats</code>) uses <code>export const revalidate = 60</code> to serve cached public metrics.
            </p>
            <p>
              <strong>CSR (Client-Side Rendering):</strong> The Instant Task Search (<code>/todos/client-search</code>) queries <code>/api/todos/*</code> and renders client-side using React hooks.
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}
