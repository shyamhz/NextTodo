import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-white py-6 text-center text-xs font-mono uppercase tracking-wider text-muted-foreground">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} NextTodo. Structured Checklists.</p>
        <div className="flex space-x-6">
          <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
          <Link href="/stats" className="hover:text-foreground transition-colors">Stats</Link>
          <a href="https://nextjs.org" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">Next.js</a>
        </div>
      </div>
    </footer>
  );
}
