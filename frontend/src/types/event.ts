export type EventCategory = "FESTIVAL" | "KIRTAN" | "YOUTH" | "SATSANG" | "OTHER";

export interface EventPhoto {
  id: string;
  imageUrl: string;
  publicId: string;
  eventId: string;
  createdAt: string;
}

export interface EventItem {
  id: string;
  title: string;
  titleNp?: string | null;
  description: string;
  descriptionNp?: string | null;
  category: EventCategory;
  eventDate: string;
  startTime?: string | null;
  venue: string;
  bannerUrl?: string | null;
  publicId?: string | null;
  isFeatured?: boolean;
  photos?: EventPhoto[];
  createdAt: string;
}
