"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BookOpen, CreditCard, FileClock, Home, Settings, Sparkles, Users } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/dashboard#templates", label: "Templates", icon: Sparkles },
  { href: "/dashboard#history", label: "History", icon: FileClock },
  { href: "/pricing", label: "Billing", icon: CreditCard },
  { href: "/documentation", label: "Docs", icon: BookOpen },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden min-h-screen w-64 border-r bg-card/70 lg:flex lg:flex-col">
      <div className="flex h-16 items-center gap-2 border-b px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground"><BarChart3 className="h-4 w-4" /></div>
        <Link href="/dashboard" className="font-semibold">AdminPilot AI</Link>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", active && "bg-muted text-foreground")}>
              <Icon className="h-4 w-4" /> {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center justify-between border-t p-4">
        <span className="text-sm text-muted-foreground">Workspace</span>
        {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? <UserButton afterSignOutUrl="/" /> : <span className="text-xs text-muted-foreground">Demo</span>}
      </div>
    </aside>
  );
}
