import { flexRender, getCoreRowModel, useReactTable, type ColumnDef, type OnChangeFn, type SortingState } from "@tanstack/react-table";
import { ArrowDownUp, Edit, Eye, Trash2 } from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import type { RecordConfig } from "./recordConfig";
import { formatCurrency, formatDate } from "../../lib/utils";

function valueAt(row: any, key: string) {
  if (key === "name" && row.lastName) return `${row.firstName || ""} ${row.lastName}`.trim();
  return key.split(".").reduce((acc, part) => acc?.[part], row);
}

function displayValue(key: string, value: unknown) {
  if (key === "amount") return formatCurrency(value as number);
  if (key === "closeDate") return formatDate(value as string);
  return String(value || "-");
}

export function RecordTable({ config, records, selected, setSelected, sorting, setSorting, onEdit, onDelete }: {
  config: RecordConfig; records: any[]; selected: string[]; setSelected: (ids: string[]) => void; sorting: SortingState; setSorting: OnChangeFn<SortingState>; onEdit: (record: any) => void; onDelete: (record: any) => void;
}) {
  const columns = useMemo<ColumnDef<any>[]>(() => [
    {
      id: "select",
      header: () => <input type="checkbox" checked={records.length > 0 && selected.length === records.length} onChange={(e) => setSelected(e.target.checked ? records.map((r) => r.id) : [])} />,
      cell: ({ row }) => <input type="checkbox" checked={selected.includes(row.original.id)} onChange={(e) => setSelected(e.target.checked ? [...selected, row.original.id] : selected.filter((id) => id !== row.original.id))} />
    },
    ...config.columns.map((col) => ({
      accessorKey: col.key,
      header: () => (
        <button
          className="inline-flex items-center gap-1 hover:text-primary"
          onClick={() => setSorting((current) => current[0]?.id === col.key ? [{ id: col.key, desc: !current[0].desc }] : [{ id: col.key, desc: false }])}
        >
          {col.header}<ArrowDownUp className="h-3 w-3" />
        </button>
      ),
      cell: ({ row }: any) => col.key === "status" && row.original.status === "Converted"
        ? <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">Converted</span>
        : displayValue(col.key, valueAt(row.original, col.key))
    })),
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" className="h-7 w-7 px-0" onClick={() => onEdit(row.original)} aria-label="Edit"><Edit className="h-4 w-4" /></Button>
          <Link to={`/${config.object}/${row.original.id}`} className="inline-flex h-7 w-7 items-center justify-center rounded border border-transparent hover:bg-slate-100" aria-label="View"><Eye className="h-4 w-4" /></Link>
          <Button variant="ghost" className="h-7 w-7 px-0 text-red-600" onClick={() => onDelete(row.original)} aria-label="Delete"><Trash2 className="h-4 w-4" /></Button>
        </div>
      )
    }
  ], [config, onDelete, onEdit, records, selected, setSelected]);

  const table = useReactTable({ data: records, columns, state: { sorting }, onSortingChange: setSorting, getCoreRowModel: getCoreRowModel() });
  return (
    <div className="overflow-hidden rounded border bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id}>{group.headers.map((header) => <th key={header.id} className="border-b px-3 py-2">{flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>
          ))}
        </thead>
        <tbody>
          {records.length === 0 ? (
            <tr><td colSpan={columns.length} className="py-16 text-center text-slate-500">No records found.</td></tr>
          ) : table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-blue-50/50">{row.getVisibleCells().map((cell) => <td key={cell.id} className="border-b px-3 py-2 align-middle">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
