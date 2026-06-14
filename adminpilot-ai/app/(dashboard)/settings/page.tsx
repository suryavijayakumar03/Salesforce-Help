import { currentUser } from "@clerk/nextjs/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isClerkConfigured } from "@/lib/env";

export default async function SettingsPage() {
  const user = isClerkConfigured() ? await currentUser() : null;
  return (
    <div className="max-w-4xl px-4 py-8 md:px-8">
      <h1 className="text-3xl font-semibold tracking-normal">Settings</h1>
      <div className="mt-6 grid gap-4">
        <Card>
          <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p>Email: {user?.emailAddresses[0]?.emailAddress || "Not available"}</p>
            <p className="mt-2">Authentication is managed by Clerk with Google and email/password sign-in enabled from your Clerk dashboard.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Workspace</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground">Team workspace records are supported in the database schema and ready for invitation flows.</CardContent>
        </Card>
      </div>
    </div>
  );
}
