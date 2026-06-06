import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth-actions";
import { LayoutDashboard, ClipboardList, Search, Bell } from "lucide-react";
import { MobileSidebar } from "@/components/mobile-sidebar";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Desktop Sidebar (Flush against the left edge, full height) */}
      <aside className="hidden md:flex flex-col w-60 h-screen border-r-2 border-black bg-cream sticky top-0 shrink-0 select-none">
        {/* Brand / Logo */}
        <div className="h-14 flex items-center px-6 border-b-2 border-black">
          <Link href="/dashboard" className="flex items-center space-x-2.5 text-sm font-mono font-bold uppercase tracking-widest text-foreground">
            <span className="h-3 w-3 bg-foreground inline-block" />
            <span>NextTodo System</span>
          </Link>
        </div>

        {/* User Info Card */}
        <div className="p-4 border-b-2 border-black">
          <div className="flex items-center space-x-2.5 bg-white p-2 border-2 border-black shadow-brutal-sm">
            <div className="h-7 w-7 bg-black text-white flex items-center justify-center font-bold text-xs border-2 border-black">
              {session.user?.name ? session.user.name[0].toUpperCase() : "U"}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-mono font-bold truncate text-foreground leading-tight">{session.user?.name}</p>
              <p className="text-[10px] font-mono text-muted-foreground truncate mt-0.5">{session.user?.email}</p>
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 p-3 space-y-1">
          <Link
            href="/dashboard"
            className="flex items-center space-x-2.5 px-3 py-2 text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground hover:bg-yellow-100 hover:text-black border-2 border-transparent hover:border-black transition-all"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Overview</span>
          </Link>
          
          <Link
            href="/todos"
            className="flex items-center space-x-2.5 px-3 py-2 text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground hover:bg-yellow-100 hover:text-black border-2 border-transparent hover:border-black transition-all"
          >
            <ClipboardList className="h-3.5 w-3.5" />
            <span>Task Board</span>
          </Link>

          <Link
            href="/todos/client-search"
            className="flex items-center space-x-2.5 px-3 py-2 text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground hover:bg-yellow-100 hover:text-black border-2 border-transparent hover:border-black transition-all"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Instant Search</span>
          </Link>
        </nav>

        {/* Sign Out Section */}
        <div className="p-4 border-t-2 border-black">
          <form action={logoutAction}>
            <Button variant="outline" size="sm" className="w-full text-xs font-mono uppercase tracking-wider justify-center h-8" type="submit">
              Sign Out Account
            </Button>
          </form>
        </div>
      </aside>

      {/* Mobile Topbar & Drawer (Sticky, hidden on desktop) */}
      <MobileSidebar session={session} />


      {/* Main content pane */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Workspace Toolbar (Desktop only) */}
        <header className="hidden md:flex h-14 border-b border-border bg-white items-center justify-between px-8 sticky top-0 z-20">
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-medium">
            Workspace: <span className="font-bold text-foreground">Personal Todo Board</span>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-1 hover:bg-yellow-100 text-muted-foreground hover:text-black border-2 border-transparent hover:border-black transition-all cursor-pointer">
              <Bell className="h-3.5 w-3.5" />
            </button>
            <div className="h-4 w-[1px] bg-border" />
            <div className="flex items-center space-x-2.5">
              <div className="h-6 w-6 rounded-sm bg-foreground text-background flex items-center justify-center text-[10px] font-mono font-bold">
                {session.user?.name ? session.user.name[0].toUpperCase() : "U"}
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-foreground font-bold">{session.user?.name}</span>
            </div>
          </div>
        </header>

        {/* Dynamic Page Container */}
        <main className="flex-1 p-6 md:p-8 max-w-4xl w-full mx-auto animate-in fade-in duration-300">
          {children}
        </main>
      </div>
    </div>
  );
}
