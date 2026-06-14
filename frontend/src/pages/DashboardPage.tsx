import { BriefcaseBusiness, Building2, Contact, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { crmApi, type Dashboard } from "../lib/api";
import { formatCurrency } from "../lib/utils";

const cards = [
  { key: "leads", label: "Leads", icon: Users },
  { key: "accounts", label: "Accounts", icon: Building2 },
  { key: "contacts", label: "Contacts", icon: Contact },
  { key: "opportunities", label: "Opportunities", icon: BriefcaseBusiness }
];

export function DashboardPage() {
  const [data, setData] = useState<Dashboard>();
  useEffect(() => { crmApi.dashboard().then(setData); }, []);
  const pipeline = data?.pipeline.map((item) => ({ stage: item.stage, amount: Number(item._sum.amount || 0), count: item._count })) || [];

  return (
    <div className="grid gap-4">
      <div className="slds-panel overflow-hidden">
        <div className="border-b bg-white px-4 py-3">
          <div className="slds-label">Home</div>
          <h1 className="text-2xl font-bold text-[#032d60]">Sales Dashboard</h1>
        </div>
        <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.key} className="rounded border bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-600">{card.label}</span>
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="mt-3 text-3xl font-bold text-[#032d60]">{data?.metrics[card.key] ?? "-"}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <section className="slds-panel p-4">
          <h2 className="mb-4 font-semibold text-[#032d60]">Opportunity Pipeline</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipeline}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="stage" />
                <YAxis tickFormatter={(v) => `$${Number(v) / 1000}k`} />
                <Tooltip formatter={(v) => formatCurrency(v as number)} />
                <Bar dataKey="amount" fill="#0176d3" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="slds-panel p-4">
          <h2 className="mb-4 font-semibold text-[#032d60]">Recent Activities</h2>
          <div className="relative ml-2 grid gap-4 border-l pl-5 text-sm">
            {["Lead qualification updated", "New account created", "Proposal sent", "Opportunity moved to Negotiation"].map((activity) => (
              <div key={activity} className="relative">
                <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white bg-primary" />
                <div className="font-semibold text-slate-800">{activity}</div>
                <div className="text-xs text-slate-500">Activity timeline placeholder</div>
              </div>
            ))}
          </div>
          <div className="mt-6 h-28">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={pipeline}>
                <Area dataKey="count" stroke="#2e844a" fill="#d9f2e6" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}
