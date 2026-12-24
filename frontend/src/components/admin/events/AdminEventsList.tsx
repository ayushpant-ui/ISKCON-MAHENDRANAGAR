"use client";

import {
  Calendar,
  Clock,
  MapPin,
  Trash2,
  Loader2,
  Sparkles,
  CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventItem } from "@/types/event";

interface AdminEventsListProps {
  items: EventItem[];
  isLoading: boolean;
  deletingId: string | null;
  onDelete: (id: string) => void;
}

export function AdminEventsList({
  items,
  isLoading,
  deletingId,
  onDelete,
}: AdminEventsListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-[#E2D6C3] bg-white p-12">
        <Loader2 className="h-6 w-6 animate-spin text-[#E06D1B]" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2D6C3] bg-white p-10 text-center">
        <CalendarDays className="mb-2 h-7 w-7 text-[#E06D1B]" />
        <p className="text-sm font-semibold text-[#2C221E]">
          No events published yet
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Use the form on the left to add an upcoming festival or kirtan.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((ev) => (
        <div
          key={ev.id}
          className="flex flex-col overflow-hidden rounded-2xl border border-[#E2D6C3] bg-white shadow-xs"
        >
          <div className="relative aspect-[16/9] w-full bg-[#F4EFE6]">
            {ev.bannerUrl ? (
              <img
                src={ev.bannerUrl}
                alt={ev.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Sparkles className="h-7 w-7 text-[#E06D1B]/60" />
              </div>
            )}

            <span className="absolute right-2.5 top-2.5 rounded-full bg-[#E06D1B] px-2.5 py-0.5 text-[10px] font-semibold text-white">
              {ev.category}
            </span>
          </div>

          <div className="flex flex-1 flex-col space-y-2 p-4">
            <div>
              <h3 className="line-clamp-1 font-serif text-sm font-bold text-[#2C221E]">
                {ev.title}
              </h3>
              {ev.titleNp && (
                <p className="line-clamp-1 text-xs text-[#6E5D54]">
                  {ev.titleNp}
                </p>
              )}
            </div>

            <div className="space-y-1 text-[11px] text-[#6E5D54]">
              <p className="flex items-center gap-1.5">
                <Calendar className="h-3 w-3 text-[#E06D1B]" />
                {new Date(ev.eventDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              {ev.startTime && (
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3 w-3 text-[#E06D1B]" />
                  {ev.startTime}
                </p>
              )}
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-[#E06D1B]" />
                <span className="truncate">{ev.venue}</span>
              </p>
            </div>

            <div className="mt-auto pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={deletingId === ev.id}
                onClick={() => onDelete(ev.id)}
                className="w-full border-destructive/30 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                {deletingId === ev.id ? (
                  <>
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                    Delete Event
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
