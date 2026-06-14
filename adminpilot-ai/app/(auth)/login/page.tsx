import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isClerkConfigured } from "@/lib/env";

export default function LoginPage() {
  const clerkReady = isClerkConfigured();

  return (
    <main className="enterprise-grid flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-semibold tracking-normal">AdminPilot AI</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in with Google or email to continue.</p>
        </div>
        {clerkReady ? (
          <SignIn routing="path" path="/login" signUpUrl="/login" fallbackRedirectUrl="/dashboard" />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Local demo mode</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>Clerk keys are blank in `.env.local`, so authentication is disabled for local preview.</p>
              <Button asChild className="w-full"><Link href="/dashboard">Open dashboard</Link></Button>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
