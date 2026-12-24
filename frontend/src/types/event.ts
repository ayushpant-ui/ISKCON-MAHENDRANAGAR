export type EventCategory = "FESTIVAL" | "KIRTAN" | "YOUTH" | "SATSANG" | "OTHER";

export interface EventItem {
  id: string;
  title: string;
  titleNp?: string | null;
  description: string;
  descriptionNp?: string | null;
  category: EventCategory;
  eventDate: string; // ISO date string
  startTime?: string | null; // e.g. "04:30 PM"
  venue: string;
  bannerUrl?: string | null;
  publicId?: string | null;
  isFeatured?: boolean;
  createdAt: string;
}
