import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

export const dynamic = "force-static";

export default function LandingPage() {
  return (
    <div className="space-y-24 py-12 animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="max-w-3xl mx-auto text-center space-y-8">
        <div className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 border-2 border-black bg-yellow-100 shadow-brutal-sm">
          [ NextTodo / Task System v2.0 ]
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
          Raw function over form. <br />
          <span className="text-muted-foreground">Checklists with brutal clarity.</span>
        </h1>
        
        <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
          A neo-brutalist workspace built for raw utility. Bold black borders. Hard shadows. No decoration. Just grids, speed, and pure function.
        </p>

        <div className="flex items-center justify-center space-x-4 pt-4">
          <Link href="/auth/register">
            <Button size="lg" className="h-10 text-xs font-mono uppercase tracking-wider px-6">
              Create Account
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </Link>
          <Link href="/about">
            <Button size="lg" variant="outline" className="h-10 text-xs font-mono uppercase tracking-wider px-6">
              System Info
            </Button>
          </Link>
        </div>
      </section>

      {/* Interactive Mock Section - Typographic Checklist */}
      <section className="max-w-3xl mx-auto border-2 border-black shadow-brutal bg-card p-6 md:p-8 space-y-6">
        <div className="flex items-center justify-between border-b-2 border-black pb-4">
          <div className="flex items-center space-x-2">
            <span className="h-2 w-2 bg-black" />
            <span className="text-[10px] font-mono uppercase tracking-wider font-bold">System Checklist / Demo</span>
          </div>
          <span className="text-[10px] font-mono text-muted-foreground">03 ITEMS</span>
        </div>

        <div className="space-y-3">
          {[
            { title: "Define interface layout structure", desc: "Wide padding with thick black borders and hard shadows", completed: true },
            { title: "Remove unnecessary gradients and shadows", desc: "Neo-brutalist raw aesthetic with stark contrast", completed: true },
            { title: "Optimize task reactivity", desc: "Sub-second database sync via server actions", completed: false }
          ].map((item, idx) => (
            <div key={idx} className="flex items-start justify-between border-2 border-black bg-muted/30 p-4 transition-all hover:shadow-brutal-sm hover:-translate-x-[-1px] hover:-translate-y-[-1px]">
              <div className="flex items-start gap-4 min-w-0">
                <div className={`mt-0.5 h-4.5 w-4.5 border border-foreground flex items-center justify-center shrink-0 ${item.completed ? "bg-foreground text-white" : ""}`}>
                  {item.completed && <Check className="h-3 w-3" />}
                </div>
                <div>
                  <h4 className={`text-xs font-bold leading-none ${item.completed ? "line-through text-muted-foreground font-normal" : "text-foreground"}`}>
                    {item.title}
                  </h4>
                  <p className="text-[10px] text-muted-foreground mt-1.5">{item.desc}</p>
                </div>
              </div>
              <span className={`text-[9px] font-mono uppercase px-2 py-0.5 border-2 border-black ${item.completed ? "bg-green-200 text-black shadow-brutal-sm" : "bg-amber-100 text-black shadow-brutal-sm"}`}>
                {item.completed ? "Done" : "Pending"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-2 border-b-2 border-black pb-6">
          <h2 className="text-xs font-mono uppercase tracking-widest font-bold">System Architecture</h2>
          <p className="text-sm text-muted-foreground">Neo-brutalist design. No decoration. Pure function.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-2 border-black shadow-brutal divide-y md:divide-y-0 md:divide-x divide-black">
          <div className="p-8 space-y-4 border-r-2 border-black bg-card">
            <span className="text-xs font-mono font-bold text-muted-foreground">01 / LATENCY</span>
            <h3 className="text-sm font-bold uppercase tracking-tight text-foreground">Immediate Updates</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              State transitions occur instantly on the client side, then sync quietly with the database. Zero spinner fatigue.
            </p>
          </div>

          <div className="p-8 space-y-4 border-r-2 border-black bg-card">
            <span className="text-xs font-mono font-bold text-muted-foreground">02 / INTERFACE</span>
            <h3 className="text-sm font-bold uppercase tracking-tight text-foreground">Neo-Brutalist Grid</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Bold 4px shadows. Thick black borders. Stark contrast. Every element purposeful, nothing decorative.
            </p>
          </div>

          <div className="p-8 space-y-4 bg-card">
            <span className="text-xs font-mono font-bold text-muted-foreground">03 / STABILITY</span>
            <h3 className="text-sm font-bold uppercase tracking-tight text-foreground">Server Authority</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Secured behind robust credentials authentication and server actions checking data mutations directly.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-3xl mx-auto border-2 border-black p-8 text-center space-y-6 bg-black text-white shadow-brutal-lg">
        <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">Structured simplicity awaits.</h2>
        <p className="text-xs text-gray-300 max-w-sm mx-auto leading-relaxed">
          Create your checklist space in less than ten seconds. NextTodo handles your daily tasks with absolute structural clarity.
        </p>
        <div className="pt-2">
          <Link href="/auth/register">
            <Button className="bg-white text-black border-2 border-black shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg text-xs font-mono uppercase tracking-wider px-8 h-10">
              Register Space
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
