import { apiFetch } from "@/lib/api";
import { EventItem } from "@/types/event";

export async function getEvents(category?: string): Promise<EventItem[]> {
  const query = category && category !== "ALL" ? `?category=${category}` : "";
  return apiFetch<EventItem[]>(`/events${query}`, { cache: "no-store" });
}

export async function createEvent(formData: FormData): Promise<EventItem> {
  return apiFetch<EventItem>("/events", {
    method: "POST",
    body: formData,
  });
}

export async function addEventPhotos(
  eventId: string,
  formData: FormData
): Promise<EventItem> {
  return apiFetch<EventItem>(`/events/${eventId}/photos`, {
    method: "POST",
    body: formData,
  });
}

export async function deleteEventPhoto(
  eventId: string,
  photoId: string
): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/events/${eventId}/photos/${photoId}`, {
    method: "DELETE",
  });
}

export async function deleteEvent(id: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/events/${id}`, {
    method: "DELETE",
  });
}
