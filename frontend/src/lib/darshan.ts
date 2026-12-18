import { apiFetch } from "@/lib/api";
import { DailyDarshanItem } from "@/types/darshan";

// Public: Fetch all Darshan photos (newest first)
export async function getDarshanList(limit?: number): Promise<DailyDarshanItem[]> {
  const query = limit ? `?limit=${limit}` : "";
  return apiFetch<DailyDarshanItem[]>(`/darshan${query}`, {
    cache: "no-store",
  });
}

// Admin (HttpOnly cookie required): Upload a new Darshan photo to Cloudinary
export async function uploadDarshan(payload: {
  image: File;
  title: string;
  caption?: string;
  darshanDate?: string;
}): Promise<DailyDarshanItem> {
  const formData = new FormData();
  formData.append("image", payload.image);
  formData.append("title", payload.title);
  if (payload.caption) formData.append("caption", payload.caption);
  if (payload.darshanDate) formData.append("darshanDate", payload.darshanDate);

  return apiFetch<DailyDarshanItem>("/darshan", {
    method: "POST",
    body: formData,
  });
}

// Admin (HttpOnly cookie required): Delete from PostgreSQL & Cloudinary
export async function deleteDarshan(id: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/darshan/${id}`, {
    method: "DELETE",
  });
}
