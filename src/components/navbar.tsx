import Link from "next/link";
import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth-actions";
import { MobileNavbarMenu } from "@/components/mobile-navbar-menu";

export async function Navbar() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-black bg-cream shadow-brutal-sm">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2.5 text-sm font-mono font-bold uppercase tracking-widest text-foreground">
          <span className="h-3 w-3 bg-foreground inline-block" />
          <span>NextTodo</span>
        </Link>
        
        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
          <Link href="/stats" className="hover:text-foreground transition-colors">Stats</Link>
          {session && (
            <>
              <Link href="/dashboard" className="hover:text-foreground transition-colors">Overview</Link>
              <Link href="/todos" className="hover:text-foreground transition-colors">Tasks</Link>
              <Link href="/todos/client-search" className="hover:text-foreground transition-colors font-bold underline decoration-foreground underline-offset-4">Search</Link>
            </>
          )}
        </nav>

        {/* Desktop Auth Section */}
        <div className="hidden md:flex items-center space-x-3">
          {session ? (
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono text-muted-foreground uppercase">
                User: <span className="font-bold text-foreground">{session.user?.name}</span>
              </span>
              <form action={logoutAction}>
                <Button variant="outline" size="sm" type="submit" className="h-8 text-xs font-mono uppercase tracking-wider px-3.5">
                  Sign Out
                </Button>
              </form>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link href="/auth/login">
                <Button variant="ghost" size="sm" className="h-8 text-xs font-mono uppercase tracking-wider px-3.5">Sign In</Button>
              </Link>
              <Link href="/auth/register">
                <Button size="sm" className="h-8 text-xs font-mono uppercase tracking-wider px-3.5">Register</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Navigation Trigger */}
        <MobileNavbarMenu session={session} />
      </div>
    </header>
  );
}

