import type { Lead } from "@/types/app";

export async function listLeads(): Promise<Lead[]> {
  const response = await fetch("/api/leads");

  if (!response.ok) {
    throw new Error("Failed to fetch leads");
  }

  return response.json();
}

export async function createLead(data: Omit<Lead, "id" | "createdAt" | "updatedAt" | "deletedAt">): Promise<Lead> {
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create lead");
  }

  return response.json();
}

export async function getLead(id: string): Promise<Lead> {
  const response = await fetch(`/api/leads/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch lead");
  }

  return response.json();
}

export async function updateLead(id: string, data: Partial<Omit<Lead, "id" | "createdAt" | "updatedAt" | "deletedAt">>): Promise<Lead> {
  const response = await fetch(`/api/leads/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update lead");
  }

  return response.json();
}

export async function deleteLead(id: string): Promise<void> {
  const response = await fetch(`/api/leads/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete lead");
  }
}