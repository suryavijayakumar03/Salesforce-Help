import { zodResolver } from "@hookform/resolvers/zod";
import { Cloud, LogIn } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Navigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Toaster } from "../components/ui/toaster";
import { crmApi } from "../lib/api";
import { useAuth } from "../store/auth";
import { useToasts } from "../store/toast";

const schema = z.object({ email: z.string().email(), password: z.string().min(6) });

export function LoginPage() {
  const { token } = useAuth();
  const push = useToasts((s) => s.push);
  const [error, setError] = useState("");
  const { register, handleSubmit, formState } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: { email: "admin@crm.local", password: "password123" } });
  if (token) return <Navigate to="/" replace />;

  return (
    <>
      <div className="grid min-h-screen place-items-center bg-[#f3f6f9] px-4">
        <div className="w-full max-w-md rounded border bg-white shadow-lightning">
          <div className="border-b px-6 py-5">
            <div className="mb-3 grid h-12 w-12 place-items-center rounded bg-[#0176d3] text-white"><Cloud className="h-7 w-7" /></div>
            <h1 className="text-xl font-bold text-[#032d60]">Lightning CRM</h1>
            <p className="text-sm text-slate-500">Sign in to your sales workspace.</p>
          </div>
          <form
            className="grid gap-4 p-6"
            onSubmit={handleSubmit(async (values) => {
              try {
                setError("");
                const result = await crmApi.login(values.email, values.password);
                localStorage.setItem("crm_token", result.token);
                localStorage.setItem("crm_user", JSON.stringify(result.user));
                push({ title: "Welcome back", tone: "success" });
                window.location.replace("/");
              } catch (error) {
                const message = error instanceof Error ? error.message : "Login failed";
                setError(message);
                push({ title: message, tone: "error" });
              }
            })}
          >
            <label className="grid gap-1 text-sm font-semibold">Email<Input {...register("email")} /></label>
            <label className="grid gap-1 text-sm font-semibold">Password<Input type="password" {...register("password")} /></label>
            {error ? <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</div> : null}
            <Button type="submit" disabled={formState.isSubmitting}><LogIn className="h-4 w-4" /> {formState.isSubmitting ? "Logging in..." : "Login"}</Button>
            <p className="text-xs text-slate-500">Demo users: admin@crm.local or user@crm.local, password password123.</p>
          </form>
        </div>
      </div>
      <Toaster />
    </>
  );
}
