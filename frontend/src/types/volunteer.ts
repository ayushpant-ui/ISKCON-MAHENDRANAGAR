export type VolunteerStatus = "PENDING" | "APPROVED" | "REJECTED";

export type VolunteerSevaArea =
  | "PRASADAM"
  | "DEITY_SEVA"
  | "KIRTAN_MUSIC"
  | "MEDIA_TECH"
  | "YOUTH_OUTREACH"
  | "EVENT_MANAGEMENT"
  | "GENERAL";

export interface VolunteerItem {
  id: string;
  fullName: string;
  phone: string;
  email?: string | null;
  age?: number | null;
  address?: string | null;
  sevaArea: VolunteerSevaArea;
  availability: string; // e.g., "Weekends", "Sundays", "Festivals only"
  experience?: string | null;
  status: VolunteerStatus;
  createdAt: string;
}
