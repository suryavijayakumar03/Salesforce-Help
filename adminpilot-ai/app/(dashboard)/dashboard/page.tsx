import { currentUser } from "@clerk/nextjs/server";
import { GeneratorWorkspace } from "@/components/dashboard/generator-workspace";
import { getUsageSummary, listGenerations } from "@/lib/data";
import { isClerkConfigured } from "@/lib/env";

export default async function DashboardPage() {
  const user = isClerkConfigured() ? await currentUser() : null;
  const userId = user?.id || "demo";
  const [generations, usage] = await Promise.all([listGenerations(userId), getUsageSummary(userId)]);

  return (
    <div className="px-4 py-6 md:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm text-muted-foreground">Good to see you{user?.firstName ? `, ${user.firstName}` : ""}.</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal">Salesforce admin command center</h1>
        </div>
      </div>
      <GeneratorWorkspace initialGenerations={generations} usage={usage} />
    </div>
  );
}
