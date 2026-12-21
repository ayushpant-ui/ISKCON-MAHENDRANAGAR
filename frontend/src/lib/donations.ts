import { apiFetch } from "@/lib/api";
import { DonationItem, PaymentStatus } from "@/types/donation";

// Admin: Fetch all donations (newest first)
export async function getDonations(params?: {
  status?: PaymentStatus | "ALL";
  search?: string;
}): Promise<DonationItem[]> {
  const query = new URLSearchParams();
  if (params?.status && params.status !== "ALL") {
    query.set("status", params.status);
  }
  if (params?.search?.trim()) {
    query.set("search", params.search.trim());
  }
  const qs = query.toString();
  return apiFetch<DonationItem[]>(`/donations${qs ? `?${qs}` : ""}`, {
    cache: "no-store",
  });
}

// Admin: Verify or update a donation's payment status
export async function updateDonationStatus(
  id: string,
  paymentStatus: PaymentStatus
): Promise<DonationItem> {
  return apiFetch<DonationItem>(`/donations/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ paymentStatus }),
  });
}

// Admin: Delete an invalid/duplicate donation entry
export async function deleteDonation(id: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/donations/${id}`, {
    method: "DELETE",
  });
}
