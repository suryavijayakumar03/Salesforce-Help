import { ArrowLeft, Edit, GitBranch, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { RecordForm } from "../components/records/RecordForm";
import { configs } from "../components/records/recordConfig";
import { Button } from "../components/ui/button";
import { Modal } from "../components/ui/modal";
import { crmApi, type CrmObject } from "../lib/api";
import { formatCurrency, formatDate } from "../lib/utils";
import { useToasts } from "../store/toast";

function DetailField({ label, value }: { label: string; value: unknown }) {
  return (
    <div className="border-b py-3">
      <div className="slds-label">{label}</div>
      <div className="mt-1 text-sm font-medium text-slate-800">{String(value || "-")}</div>
    </div>
  );
}

export function RecordDetailPage() {
  const { object = "leads", id = "" } = useParams();
  const config = configs[object as CrmObject] || configs.leads;
  const [record, setRecord] = useState<any>();
  const [edit, setEdit] = useState(false);
  const push = useToasts((s) => s.push);
  const navigate = useNavigate();

  async function load() {
    setRecord(await crmApi.get(config.object, id));
  }
  useEffect(() => { load(); }, [config.object, id]);

  async function remove() {
    if (!confirm(`Delete this ${config.singular.toLowerCase()}?`)) return;
    await crmApi.remove(config.object, id);
    push({ title: `${config.singular} deleted`, tone: "success" });
    navigate(`/${config.object}`);
  }

  async function convert() {
    try {
      await crmApi.convertLead(id);
      push({ title: "Lead converted", tone: "success" });
      await load();
    } catch (error) {
      push({ title: error instanceof Error ? error.message : "Conversion failed", tone: "error" });
    }
  }

  if (!record) return <div className="slds-panel p-8 text-center text-slate-500">Loading record...</div>;

  return (
    <div className="grid gap-4">
      <section className="slds-panel overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b bg-white px-4 py-3">
          <Link to={`/${config.object}`} className="rounded border p-2 hover:bg-slate-50"><ArrowLeft className="h-4 w-4" /></Link>
          <div className="mr-auto">
            <div className="slds-label">{config.singular}</div>
            <h1 className="text-2xl font-bold text-[#032d60]">{config.display(record)}</h1>
          </div>
          {record.status === "Converted" ? <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Converted</span> : null}
          {config.object === "leads" ? <Button disabled={record.status === "Converted"} onClick={convert}><GitBranch className="h-4 w-4" /> Convert</Button> : null}
          <Button variant="outline" onClick={() => setEdit(true)}><Edit className="h-4 w-4" /> Edit</Button>
          <Button variant="danger" onClick={remove}><Trash2 className="h-4 w-4" /> Delete</Button>
        </div>
        <div className="grid gap-6 p-4 xl:grid-cols-[1fr_360px]">
          <div className="grid gap-x-8 md:grid-cols-2">
            {config.fields.map((field) => (
              <DetailField key={field.name} label={field.label} value={field.name === "amount" ? formatCurrency(record[field.name]) : field.name === "closeDate" ? formatDate(record[field.name]) : record[field.name]} />
            ))}
            <DetailField label="Created Date" value={formatDate(record.createdAt)} />
            <DetailField label="Updated Date" value={formatDate(record.updatedAt)} />
          </div>
          <aside className="grid content-start gap-4">
            <div className="rounded border bg-slate-50 p-4">
              <h2 className="font-semibold text-[#032d60]">Activity Timeline</h2>
              <div className="mt-4 grid gap-3 text-sm text-slate-600">
                <div className="rounded border bg-white p-3">Record viewed</div>
                <div className="rounded border bg-white p-3">Follow-up task placeholder</div>
              </div>
            </div>
            <RelatedPanel object={config.object} record={record} />
          </aside>
        </div>
      </section>
      {edit ? (
        <Modal title={`Edit ${config.singular}`} onClose={() => setEdit(false)}>
          <RecordForm config={config} initial={record} onCancel={() => setEdit(false)} onSubmit={async (values) => {
            await crmApi.update(config.object, id, values);
            push({ title: `${config.singular} updated`, tone: "success" });
            setEdit(false);
            await load();
          }} />
        </Modal>
      ) : null}
    </div>
  );
}

function RelatedPanel({ object, record }: { object: CrmObject; record: any }) {
  if (object === "accounts") {
    return (
      <div className="rounded border bg-white p-4">
        <h2 className="font-semibold text-[#032d60]">Related Records</h2>
        <div className="mt-3 grid gap-2 text-sm">
          <div className="font-semibold">Contacts</div>
          {(record.contacts || []).map((item: any) => <Link className="text-primary hover:underline" key={item.id} to={`/contacts/${item.id}`}>{item.firstName} {item.lastName}</Link>)}
          <div className="mt-3 font-semibold">Opportunities</div>
          {(record.opportunities || []).map((item: any) => <Link className="text-primary hover:underline" key={item.id} to={`/opportunities/${item.id}`}>{item.name}</Link>)}
        </div>
      </div>
    );
  }
  if (object === "leads" && record.status === "Converted") {
    return (
      <div className="rounded border bg-white p-4">
        <h2 className="font-semibold text-[#032d60]">Converted Records</h2>
        <div className="mt-3 grid gap-2 text-sm">
          {record.convertedAccount ? <Link className="text-primary hover:underline" to={`/accounts/${record.convertedAccount.id}`}>Account: {record.convertedAccount.name}</Link> : null}
          {record.convertedContact ? <Link className="text-primary hover:underline" to={`/contacts/${record.convertedContact.id}`}>Contact: {record.convertedContact.firstName} {record.convertedContact.lastName}</Link> : null}
          {record.convertedOpportunity ? <Link className="text-primary hover:underline" to={`/opportunities/${record.convertedOpportunity.id}`}>Opportunity: {record.convertedOpportunity.name}</Link> : null}
        </div>
      </div>
    );
  }
  return <div className="rounded border bg-white p-4 text-sm text-slate-500">Related records appear here.</div>;
}
