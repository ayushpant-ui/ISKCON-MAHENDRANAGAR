"use client";

import { useState } from "react";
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
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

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
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2D6C3] bg-white shadow-xl"
      >
        {event.bannerUrl && (
          <div className="relative aspect-[16/9] w-full bg-[#F4EFE6]">
            <img
              src={previewUrl || event.bannerUrl}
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

          {/* Multi-photo Gallery */}
          {event.photos && event.photos.length > 0 && (
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-[#2C221E]">
                {lang === "np" ? "फोटो ग्यालेरी" : "Event Gallery"} (
                {event.photos.length})
              </h3>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {event.photos.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setPreviewUrl(photo.imageUrl)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 transition ${
                      previewUrl === photo.imageUrl
                        ? "border-[#E06D1B]"
                        : "border-transparent hover:border-[#E2D6C3]"
                    }`}
                  >
                    <img
                      src={photo.imageUrl}
                      alt={title}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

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
