import { z } from "zod";

export const leadStatuses = ["New", "Working", "Qualified", "Unqualified", "Converted"] as const;
export const leadSources = ["Web", "Phone Inquiry", "Partner Referral", "Purchased List", "Other"] as const;
export const industries = ["Technology", "Finance", "Healthcare", "Retail", "Manufacturing", "Education"] as const;
export const accountTypes = ["Prospect", "Customer", "Partner", "Competitor"] as const;
export const opportunityStages = ["Prospecting", "Qualification", "Proposal", "Negotiation", "Closed Won", "Closed Lost"] as const;

const optionalEmail = z.union([z.literal(""), z.string().email("Enter a valid email")]).optional().nullable();
const optionalUrl = z.union([z.literal(""), z.string().url("Enter a valid URL")]).optional().nullable();

export const leadSchema = z.object({
  firstName: z.string().optional().nullable(),
  lastName: z.string().min(1, "Last Name is required"),
  company: z.string().min(1, "Company is required"),
  email: optionalEmail,
  phone: z.string().optional().nullable(),
  leadSource: z.string().optional().nullable(),
  status: z.string().optional().nullable(),
  industry: z.string().optional().nullable(),
  address: z.string().optional().nullable()
});

export const accountSchema = z.object({
  name: z.string().min(1, "Account Name is required"),
  industry: z.string().optional().nullable(),
  website: optionalUrl,
  phone: z.string().optional().nullable(),
  billingAddress: z.string().optional().nullable(),
  type: z.string().optional().nullable()
});

export const contactSchema = z.object({
  firstName: z.string().optional().nullable(),
  lastName: z.string().min(1, "Last Name is required"),
  email: optionalEmail,
  phone: z.string().optional().nullable(),
  title: z.string().optional().nullable(),
  department: z.string().optional().nullable(),
  accountId: z.string().uuid().optional().nullable()
});

export const opportunitySchema = z.object({
  name: z.string().min(1, "Opportunity Name is required"),
  stage: z.string().optional().nullable(),
  amount: z.coerce.number().min(0).optional().nullable(),
  closeDate: z.coerce.date().optional().nullable(),
  accountId: z.string().uuid().optional().nullable(),
  description: z.string().optional().nullable()
});

export const bulkSchema = z.object({
  ids: z.array(z.string().uuid()).min(1),
  data: z.record(z.unknown()).optional()
});

export type LeadInput = z.infer<typeof leadSchema>;
export type AccountInput = z.infer<typeof accountSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type OpportunityInput = z.infer<typeof opportunitySchema>;
