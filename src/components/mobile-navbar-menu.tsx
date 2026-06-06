"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth-actions";

interface MobileNavbarMenuProps {
  session: {
    user?: {
      name?: string | null;
      email?: string | null;
    } | null;
  } | null;
}

export function MobileNavbarMenu({ session }: MobileNavbarMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  // Close the menu when clicking on a link
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="md:hidden">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center p-2 rounded-sm text-muted-foreground hover:text-foreground hover:bg-secondary/20 transition-all cursor-pointer"
        aria-label="Toggle navigation menu"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <>
          {/* Backdrop for closing by clicking outside */}
          <div
            className="fixed inset-x-0 top-14 bottom-0 bg-black/10 backdrop-blur-xs z-30"
            onClick={closeMenu}
          />
          
          <div className="absolute top-[56px] left-0 w-full border-b border-border bg-white p-6 shadow-lg flex flex-col space-y-5 z-40 animate-in fade-in slide-in-from-top-2 duration-150">
            {/* Navigation Links */}
            <nav className="flex flex-col space-y-3.5 text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
              <Link
                href="/"
                onClick={closeMenu}
                className="hover:text-foreground transition-colors py-1"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={closeMenu}
                className="hover:text-foreground transition-colors py-1"
              >
                About
              </Link>
              <Link
                href="/stats"
                onClick={closeMenu}
                className="hover:text-foreground transition-colors py-1"
              >
                Stats
              </Link>
              {session && (
                <>
                  <div className="h-[1px] bg-border my-1" />
                  <Link
                    href="/dashboard"
                    onClick={closeMenu}
                    className="hover:text-foreground transition-colors py-1"
                  >
                    Overview
                  </Link>
                  <Link
                    href="/todos"
                    onClick={closeMenu}
                    className="hover:text-foreground transition-colors py-1"
                  >
                    Tasks
                  </Link>
                  <Link
                    href="/todos/client-search"
                    onClick={closeMenu}
                    className="hover:text-foreground transition-colors font-bold underline decoration-foreground underline-offset-4 py-1"
                  >
                    Search
                  </Link>
                </>
              )}
            </nav>

            <div className="h-[1px] bg-border" />

            {/* Auth / Account Actions */}
            <div className="flex flex-col space-y-3">
              {session ? (
                <div className="flex flex-col space-y-3">
                  <div className="text-xs font-mono text-muted-foreground uppercase">
                    User: <span className="font-bold text-foreground">{session.user?.name}</span>
                  </div>
                  <form action={logoutAction} onSubmit={closeMenu}>
                    <Button
                      variant="outline"
                      size="sm"
                      type="submit"
                      className="w-full h-9 text-xs font-mono uppercase tracking-wider justify-center"
                    >
                      Sign Out
                    </Button>
                  </form>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/auth/login" onClick={closeMenu} className="w-full">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full h-9 text-xs font-mono uppercase tracking-wider justify-center"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/auth/register" onClick={closeMenu} className="w-full">
                    <Button
                      size="sm"
                      className="w-full h-9 text-xs font-mono uppercase tracking-wider justify-center"
                    >
                      Register
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
