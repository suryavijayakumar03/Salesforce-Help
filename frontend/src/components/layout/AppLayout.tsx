import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BarChart3, BriefcaseBusiness, Building2, Contact, LayoutDashboard, LogOut, Moon, Search, Sparkles, Users } from "lucide-react";
import { Button } from "../ui/button";
import { useAuth } from "../../store/auth";
import { Toaster } from "../ui/toaster";
import { cn } from "../../lib/utils";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/leads", label: "Leads", icon: Users },
  { to: "/accounts", label: "Accounts", icon: Building2 },
  { to: "/contacts", label: "Contacts", icon: Contact },
  { to: "/opportunities", label: "Opportunities", icon: BriefcaseBusiness }
];

export function AppLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#f3f6f9]">
      <header className="sticky top-0 z-40 flex h-14 items-center border-b bg-[#0176d3] px-4 text-white shadow-sm">
        <Link to="/" className="flex items-center gap-2 pr-4 text-base font-bold">
          <span className="grid h-8 w-8 place-items-center rounded bg-white text-primary"><Sparkles className="h-5 w-5" /></span>
          Lightning CRM
        </Link>
        <nav className="hidden h-full items-end gap-1 md:flex">
          {nav.slice(1).map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => cn("rounded-t px-4 py-3 text-sm font-semibold hover:bg-white/15", isActive && "bg-white text-[#032d60]")}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mx-4 hidden max-w-xl flex-1 items-center rounded bg-white/95 px-3 text-slate-500 md:flex">
          <Search className="h-4 w-4" />
          <input className="h-9 flex-1 bg-transparent px-2 text-sm text-slate-800" placeholder="Search Salesforce-style records..." />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" className="border-white/20 text-white hover:bg-white/15" aria-label="Toggle dark mode"><Moon className="h-4 w-4" /></Button>
          <span className="hidden text-sm font-medium sm:block">{user?.name}</span>
          <Button variant="ghost" className="border-white/20 text-white hover:bg-white/15" onClick={logout}><LogOut className="h-4 w-4" /></Button>
        </div>
      </header>
      <div className="flex">
        <aside className="hidden w-60 shrink-0 border-r bg-white lg:block">
          <div className="border-b px-4 py-3">
            <div className="slds-label">Sales App</div>
            <div className="text-sm font-semibold text-slate-800">Workspace</div>
          </div>
          <nav className="grid gap-1 p-3">
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => cn("flex items-center gap-3 rounded px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-blue-50", isActive && "bg-blue-100 text-primary")}>
                  <Icon className="h-4 w-4" /> {item.label}
                </NavLink>
              );
            })}
          </nav>
        </aside>
        <main className="min-w-0 flex-1 p-4 lg:p-6">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
            <BarChart3 className="h-4 w-4" />
            {location.pathname === "/" ? "Home" : location.pathname.split("/").filter(Boolean).join(" / ")}
          </div>
          <Outlet />
        </main>
      </div>
      <Toaster />
    </div>
  );
}
