import { CheckCircle2, XCircle } from "lucide-react";
import { useToasts } from "../../store/toast";
import { cn } from "../../lib/utils";

export function Toaster() {
  const { toasts, dismiss } = useToasts();
  return (
    <div className="fixed right-4 top-16 z-50 grid gap-2">
      {toasts.map((toast) => (
        <button
          key={toast.id}
          onClick={() => dismiss(toast.id)}
          className={cn("flex min-w-72 items-center gap-2 rounded border bg-white px-4 py-3 text-left text-sm shadow-lg", toast.tone === "error" && "border-red-200", toast.tone === "success" && "border-emerald-200")}
        >
          {toast.tone === "error" ? <XCircle className="h-4 w-4 text-red-600" /> : <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
          <span className="font-medium">{toast.title}</span>
        </button>
      ))}
    </div>
  );
}
