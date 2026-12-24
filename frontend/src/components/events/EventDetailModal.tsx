"use client";

import { Calendar, Clock, MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventItem } from "@/types/event";
import { useLanguage } from "@/context/LanguageContext";

interface EventDetailModalProps {
  event: EventItem;
  onClose: () => void;
}

export function EventDetailModal({ event, onClose }: EventDetailModalProps) {
  const { lang } = useLanguage();
  const title = lang === "np" && event.titleNp ? event.titleNp : event.title;
  const desc =
    lang === "np" && event.descriptionNp ? event.descriptionNp : event.description;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E2D6C3] bg-white shadow-xl"
      >
        {event.bannerUrl && (
          <div className="relative aspect-[16/9] w-full bg-[#F4EFE6]">
            <img
              src={event.bannerUrl}
              alt={title}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 text-[#2C221E] shadow hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="space-y-4 p-6">
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#2C221E]">
              {title}
            </h2>
            {!event.bannerUrl && (
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1 text-[#6E5D54] hover:bg-[#F4EFE6]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-3 rounded-xl bg-[#FAF7F2] p-3 text-xs text-[#2C221E]">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#E06D1B]" />
              {new Date(event.eventDate).toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            {event.startTime && (
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#E06D1B]" />
                {event.startTime}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E06D1B]" />
              {event.venue}
            </span>
          </div>

          <p className="whitespace-pre-line text-sm leading-relaxed text-[#6E5D54]">
            {desc}
          </p>

          <div className="flex justify-end pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              className="border-[#E2D6C3] text-xs"
            >
              {lang === "np" ? "बन्द गर्नुहोस्" : "Close"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
