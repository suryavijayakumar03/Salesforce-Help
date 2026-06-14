import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { RecordConfig } from "./recordConfig";
import { Button } from "../ui/button";
import { Input, Select, Textarea } from "../ui/input";

export function RecordForm({ config, initial, onSubmit, onCancel, bulk }: { config: RecordConfig; initial?: any; bulk?: boolean; onSubmit: (values: any) => Promise<void>; onCancel: () => void }) {
  const schema = bulk ? config.schema.partial() : config.schema;
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema), defaultValues: initial || {} });

  return (
    <form className="grid gap-4 p-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        {config.fields.map((field) => (
          <label key={field.name} className={field.type === "textarea" ? "grid gap-1 md:col-span-2" : "grid gap-1"}>
            <span className="text-sm font-semibold text-slate-700">{field.label}{field.required && !bulk ? <span className="text-red-600"> *</span> : null}</span>
            {field.type === "textarea" ? (
              <Textarea {...register(field.name)} />
            ) : field.type === "select" ? (
              <Select {...register(field.name)}>
                <option value="">-- None --</option>
                {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
              </Select>
            ) : (
              <Input type={field.type || "text"} {...register(field.name)} />
            )}
            {formState.errors[field.name]?.message ? <span className="text-xs text-red-600">{String(formState.errors[field.name]?.message)}</span> : null}
          </label>
        ))}
      </div>
      <div className="-mx-4 -mb-4 flex justify-end gap-2 border-t bg-slate-50 px-4 py-3">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button disabled={formState.isSubmitting}>{bulk ? "Update Selected" : "Save"}</Button>
      </div>
    </form>
  );
}
