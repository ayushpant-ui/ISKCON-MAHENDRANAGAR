import { apiFetch } from "@/lib/api";
import { VolunteerItem, VolunteerStatus, VolunteerSevaArea } from "@/types/volunteer";

export interface CreateVolunteerInput {
  fullName: string;
  phone: string;
  email?: string;
  age?: number;
  address?: string;
  sevaArea: VolunteerSevaArea;
  availability: string;
  experience?: string;
}

// Public: Submit volunteer registration
export async function registerVolunteer(
  input: CreateVolunteerInput
): Promise<VolunteerItem> {
  return apiFetch<VolunteerItem>("/volunteers", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

// Admin: Fetch all volunteers
export async function getVolunteers(status?: string): Promise<VolunteerItem[]> {
  const query = status && status !== "ALL" ? `?status=${status}` : "";
  return apiFetch<VolunteerItem[]>(`/volunteers${query}`, {
    cache: "no-store",
  });
}

// Admin: Update status (PENDING / APPROVED / REJECTED)
export async function updateVolunteerStatus(
  id: string,
  status: VolunteerStatus
): Promise<VolunteerItem> {
  return apiFetch<VolunteerItem>(`/volunteers/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

// Admin: Delete volunteer record
export async function deleteVolunteer(id: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/volunteers/${id}`, {
    method: "DELETE",
  });
}
