import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-normal">AdminPilot AI</Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <Link href="/#features">Features</Link>
          <Link href="/#demo">Demo</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/documentation">Docs</Link>
        </nav>
        <div className="flex items-center gap-3">
          <SignedOut>
            <Button asChild variant="ghost"><Link href="/login">Log in</Link></Button>
            <Button asChild><Link href="/login">Start free</Link></Button>
          </SignedOut>
          <SignedIn>
            <Button asChild variant="outline"><Link href="/dashboard">Dashboard</Link></Button>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </header>
  );
}
