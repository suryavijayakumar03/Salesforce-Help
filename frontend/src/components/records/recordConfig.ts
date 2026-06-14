import { accountSchema, contactSchema, leadSchema, opportunitySchema, accountTypes, industries, leadSources, leadStatuses, opportunityStages } from "../../../../shared/src";
import type { AnyZodObject } from "zod";
import type { Account, Contact, CrmObject, Lead, Opportunity } from "../../lib/api";

export type Field = { name: string; label: string; type?: "text" | "email" | "number" | "date" | "textarea" | "select"; required?: boolean; options?: readonly string[] };
export type RecordConfig = {
  object: CrmObject;
  label: string;
  singular: string;
  schema: AnyZodObject;
  fields: Field[];
  columns: Array<{ key: string; header: string }>;
  display: (record: any) => string;
};

export const configs: Record<CrmObject, RecordConfig> = {
  leads: {
    object: "leads",
    label: "Leads",
    singular: "Lead",
    schema: leadSchema,
    fields: [
      { name: "firstName", label: "First Name" },
      { name: "lastName", label: "Last Name", required: true },
      { name: "company", label: "Company", required: true },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone" },
      { name: "leadSource", label: "Lead Source", type: "select", options: leadSources },
      { name: "status", label: "Status", type: "select", options: leadStatuses },
      { name: "industry", label: "Industry", type: "select", options: industries },
      { name: "address", label: "Address", type: "textarea" }
    ],
    columns: [
      { key: "name", header: "Lead Name" },
      { key: "company", header: "Company" },
      { key: "status", header: "Status" },
      { key: "email", header: "Email" },
      { key: "phone", header: "Phone" }
    ],
    display: (lead: Lead) => `${lead.firstName || ""} ${lead.lastName}`.trim()
  },
  accounts: {
    object: "accounts",
    label: "Accounts",
    singular: "Account",
    schema: accountSchema,
    fields: [
      { name: "name", label: "Account Name", required: true },
      { name: "industry", label: "Industry", type: "select", options: industries },
      { name: "website", label: "Website" },
      { name: "phone", label: "Phone" },
      { name: "billingAddress", label: "Billing Address", type: "textarea" },
      { name: "type", label: "Account Type", type: "select", options: accountTypes }
    ],
    columns: [
      { key: "name", header: "Account Name" },
      { key: "industry", header: "Industry" },
      { key: "type", header: "Type" },
      { key: "website", header: "Website" },
      { key: "phone", header: "Phone" }
    ],
    display: (account: Account) => account.name
  },
  contacts: {
    object: "contacts",
    label: "Contacts",
    singular: "Contact",
    schema: contactSchema,
    fields: [
      { name: "firstName", label: "First Name" },
      { name: "lastName", label: "Last Name", required: true },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone" },
      { name: "title", label: "Title" },
      { name: "department", label: "Department" },
      { name: "accountId", label: "Account ID" }
    ],
    columns: [
      { key: "name", header: "Contact Name" },
      { key: "account.name", header: "Account" },
      { key: "email", header: "Email" },
      { key: "phone", header: "Phone" },
      { key: "title", header: "Title" }
    ],
    display: (contact: Contact) => `${contact.firstName || ""} ${contact.lastName}`.trim()
  },
  opportunities: {
    object: "opportunities",
    label: "Opportunities",
    singular: "Opportunity",
    schema: opportunitySchema,
    fields: [
      { name: "name", label: "Opportunity Name", required: true },
      { name: "stage", label: "Stage", type: "select", options: opportunityStages },
      { name: "amount", label: "Amount", type: "number" },
      { name: "closeDate", label: "Close Date", type: "date" },
      { name: "accountId", label: "Account ID" },
      { name: "description", label: "Description", type: "textarea" }
    ],
    columns: [
      { key: "name", header: "Opportunity Name" },
      { key: "account.name", header: "Account" },
      { key: "stage", header: "Stage" },
      { key: "amount", header: "Amount" },
      { key: "closeDate", header: "Close Date" }
    ],
    display: (opp: Opportunity) => opp.name
  }
};
