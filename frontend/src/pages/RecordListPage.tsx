import type { SortingState } from "@tanstack/react-table";
import { Download, Edit, Plus, Search, Trash2, Upload } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { RecordForm } from "../components/records/RecordForm";
import { RecordTable } from "../components/records/RecordTable";
import { configs } from "../components/records/recordConfig";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Modal } from "../components/ui/modal";
import { crmApi, type CrmObject } from "../lib/api";
import { useToasts } from "../store/toast";

export function RecordListPage() {
  const { object = "leads" } = useParams();
  const config = configs[object as CrmObject] || configs.leads;
  const push = useToasts((s) => s.push);
  const [records, setRecords] = useState<any[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [modal, setModal] = useState<{ mode: "new" | "edit" | "bulk"; record?: any }>();
  const [loading, setLoading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const pageSize = 10;
  const selectedRecords = useMemo(() => records.filter((record) => selected.includes(record.id)), [records, selected]);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize), search });
    if (sorting[0]) {
      const sortBy = sorting[0].id === "name" && ["leads", "contacts"].includes(config.object) ? "lastName" : sorting[0].id;
      if (!sortBy.includes(".")) params.set("sortBy", sortBy);
      params.set("sortOrder", sorting[0].desc ? "desc" : "asc");
    }
    try {
      const result = await crmApi.list<any>(config.object, params);
      setRecords(result.data);
      setTotal(result.total);
    } finally {
      setLoading(false);
    }
  }, [config.object, page, search, sorting]);

  useEffect(() => { setSelected([]); setPage(1); }, [config.object]);
  useEffect(() => { load(); }, [load]);

  async function submit(values: any) {
    try {
      const payload = modal?.mode === "bulk"
        ? Object.fromEntries(Object.entries(values).filter(([, value]) => value !== "" && value !== undefined && value !== null))
        : values;
      if (modal?.mode === "new") await crmApi.create(config.object, values);
      if (modal?.mode === "edit" && modal.record) await crmApi.update(config.object, modal.record.id, values);
      if (modal?.mode === "bulk") await crmApi.bulkUpdate(config.object, selected, payload);
      push({ title: `${config.singular} saved`, tone: "success" });
      setModal(undefined);
      await load();
    } catch (error) {
      push({ title: error instanceof Error ? error.message : "Save failed", tone: "error" });
    }
  }

  async function deleteRecords(ids: string[]) {
    if (!confirm(`Delete ${ids.length} ${config.label.toLowerCase()}?`)) return;
    try {
      if (ids.length === 1) await crmApi.remove(config.object, ids[0]);
      else await crmApi.bulkDelete(config.object, ids);
      setSelected([]);
      push({ title: "Records deleted", tone: "success" });
      await load();
    } catch (error) {
      push({ title: error instanceof Error ? error.message : "Delete failed", tone: "error" });
    }
  }

  function exportCsv() {
    const rows = selectedRecords.length ? selectedRecords : records;
    const headers = config.fields.map((field) => field.name);
    const csv = [
      headers.join(","),
      ...rows.map((row) => headers.map((key) => `"${String(row[key] ?? "").replaceAll('"', '""')}"`).join(","))
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${config.object}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function importCsv(file: File) {
    const text = await file.text();
    const [headerLine, ...lines] = text.split(/\r?\n/).filter(Boolean);
    const headers = headerLine.split(",").map((header) => header.trim());
    const allowed = new Set(config.fields.map((field) => field.name));
    const rows = lines.map((line) => {
      const values = line.match(/("([^"]|"")*"|[^,]+)/g)?.map((value) => value.replace(/^"|"$/g, "").replaceAll('""', '"')) || [];
      return Object.fromEntries(headers.map((header, index) => [header, values[index] || ""]).filter(([header]) => allowed.has(header)));
    });
    try {
      await Promise.all(rows.map((row) => crmApi.create(config.object, row)));
      push({ title: `Imported ${rows.length} records`, tone: "success" });
      await load();
    } catch (error) {
      push({ title: error instanceof Error ? error.message : "Import failed", tone: "error" });
    }
  }

  return (
    <div className="grid gap-3">
      <section className="slds-panel overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b bg-white px-4 py-3">
          <div className="mr-auto">
            <div className="slds-label">{config.singular}</div>
            <h1 className="text-2xl font-bold text-[#032d60]">{config.label}</h1>
          </div>
          <Button onClick={() => setModal({ mode: "new" })}><Plus className="h-4 w-4" /> New</Button>
          <Button variant="outline" disabled={selected.length !== 1} onClick={() => setModal({ mode: "edit", record: selectedRecords[0] })}><Edit className="h-4 w-4" /> Edit</Button>
          <Button variant="outline" disabled={selected.length < 2} onClick={() => setModal({ mode: "bulk" })}><Edit className="h-4 w-4" /> Bulk Edit</Button>
          <Button variant="outline" disabled={selected.length === 0} onClick={() => deleteRecords(selected)}><Trash2 className="h-4 w-4" /> Bulk Delete</Button>
        </div>
        <div className="flex flex-wrap items-center gap-2 border-b bg-slate-50 px-4 py-3">
          <div className="relative min-w-72 flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input className="pl-9" placeholder={`Search ${config.label.toLowerCase()}...`} value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <input ref={fileInput} className="hidden" type="file" accept=".csv,text/csv" onChange={(event) => event.target.files?.[0] && importCsv(event.target.files[0])} />
          <Button variant="outline" onClick={() => fileInput.current?.click()}><Upload className="h-4 w-4" /> Import</Button>
          <Button variant="outline" onClick={exportCsv}><Download className="h-4 w-4" /> Export</Button>
          {selected.length > 0 ? <span className="rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-primary">{selected.length} selected</span> : null}
        </div>
        {loading ? <div className="p-8 text-center text-sm text-slate-500">Loading records...</div> : (
          <RecordTable config={config} records={records} selected={selected} setSelected={setSelected} sorting={sorting} setSorting={setSorting} onEdit={(record) => setModal({ mode: "edit", record })} onDelete={(record) => deleteRecords([record.id])} />
        )}
        <div className="flex items-center justify-between px-4 py-3 text-sm text-slate-600">
          <span>{total} records</span>
          <div className="flex items-center gap-2">
            <Button variant="outline" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
            <span>Page {page}</span>
            <Button variant="outline" disabled={page * pageSize >= total} onClick={() => setPage((p) => p + 1)}>Next</Button>
          </div>
        </div>
      </section>
      {modal ? (
        <Modal title={modal.mode === "bulk" ? `Bulk Edit ${selected.length} ${config.label}` : `${modal.mode === "new" ? "New" : "Edit"} ${config.singular}`} onClose={() => setModal(undefined)}>
          <RecordForm config={config} initial={modal.record} bulk={modal.mode === "bulk"} onSubmit={submit} onCancel={() => setModal(undefined)} />
        </Modal>
      ) : null}
    </div>
  );
}
