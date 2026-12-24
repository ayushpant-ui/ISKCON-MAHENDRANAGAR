import { apiFetch } from "@/lib/api";
import { EventItem } from "@/types/event";

// Public: Fetch upcoming & past events
export async function getEvents(category?: string): Promise<EventItem[]> {
  const query = category && category !== "ALL" ? `?category=${category}` : "";
  return apiFetch<EventItem[]>(`/events${query}`, {
    cache: "no-store",
  });
}

// Admin: Create a new event with optional Cloudinary banner
export async function createEvent(formData: FormData): Promise<EventItem> {
  return apiFetch<EventItem>("/events", {
    method: "POST",
    body: formData,
  });
}

// Admin: Delete an event
export async function deleteEvent(id: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/events/${id}`, {
    method: "DELETE",
  });
}
