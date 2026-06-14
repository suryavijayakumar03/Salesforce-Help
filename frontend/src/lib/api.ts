const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export type ListResponse<T> = { data: T[]; total: number; page: number; pageSize: number };

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("crm_token");
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
      }
    });
  } catch {
    throw new Error(`Cannot reach backend API at ${API_URL}. Start backend with npm run dev --prefix backend.`);
  }
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || "Request failed");
  }
  return response.json();
}

export const crmApi = {
  login: (email: string, password: string) => api<{ token: string; user: User }>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  dashboard: () => api<Dashboard>("/dashboard"),
  list: <T>(object: CrmObject, params: URLSearchParams) => api<ListResponse<T>>(`/${object}?${params}`),
  get: <T>(object: CrmObject, id: string) => api<T>(`/${object}/${id}`),
  create: <T>(object: CrmObject, data: unknown) => api<T>(`/${object}`, { method: "POST", body: JSON.stringify(data) }),
  update: <T>(object: CrmObject, id: string, data: unknown) => api<T>(`/${object}/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  remove: (object: CrmObject, id: string) => api(`/${object}/${id}`, { method: "DELETE" }),
  bulkUpdate: (object: CrmObject, ids: string[], data: unknown) => api(`/${object}/bulk-update`, { method: "POST", body: JSON.stringify({ ids, data }) }),
  bulkDelete: (object: CrmObject, ids: string[]) => api(`/${object}/bulk-delete`, { method: "POST", body: JSON.stringify({ ids }) }),
  convertLead: (id: string) => api(`/leads/${id}/convert`, { method: "POST" })
};

export type CrmObject = "leads" | "accounts" | "contacts" | "opportunities";
export type User = { id: string; name: string; email: string; role: "ADMIN" | "USER" };
export type Dashboard = { metrics: Record<string, number>; pipeline: Array<{ stage: string; _sum: { amount: string | number | null }; _count: number }> };

export type Audit = { id: string; createdAt: string; updatedAt: string; createdById?: string; updatedById?: string };
export type Lead = Audit & {
  firstName?: string; lastName: string; company: string; email?: string; phone?: string; leadSource?: string; status: string; industry?: string; address?: string;
  convertedAccount?: Account; convertedContact?: Contact; convertedOpportunity?: Opportunity;
};
export type Account = Audit & { name: string; industry?: string; website?: string; phone?: string; billingAddress?: string; type?: string; contacts?: Contact[]; opportunities?: Opportunity[] };
export type Contact = Audit & { firstName?: string; lastName: string; email?: string; phone?: string; title?: string; department?: string; accountId?: string; account?: Account };
export type Opportunity = Audit & { name: string; stage: string; amount: number; closeDate?: string; accountId?: string; account?: Account; description?: string };
