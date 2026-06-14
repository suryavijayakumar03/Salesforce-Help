import { X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./button";

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/35 px-4 py-10">
      <div className="w-full max-w-2xl overflow-hidden rounded border bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b bg-slate-50 px-4 py-3">
          <h2 className="text-base font-semibold text-slate-800">{title}</h2>
          <Button variant="ghost" onClick={onClose} aria-label="Close"><X className="h-4 w-4" /></Button>
        </div>
        {children}
      </div>
    </div>
  );
}
