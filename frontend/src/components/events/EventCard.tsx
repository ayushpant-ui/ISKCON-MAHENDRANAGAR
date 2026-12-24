"use client";

import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";
import { EventItem } from "@/types/event";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORY_LABELS: Record<EventItem["category"], { en: string; np: string }> = {
  FESTIVAL: { en: "Festival", np: "पर्व" },
  KIRTAN: { en: "Kirtan", np: "कीर्तन" },
  YOUTH: { en: "Youth Program", np: "युवा कार्यक्रम" },
  SATSANG: { en: "Satsang", np: "सत्संग" },
  OTHER: { en: "Special", np: "विशेष" },
};

interface EventCardProps {
  event: EventItem;
  onSelect: (event: EventItem) => void;
}

export function EventCard({ event, onSelect }: EventCardProps) {
  const { lang } = useLanguage();
  const title = lang === "np" && event.titleNp ? event.titleNp : event.title;
  const desc =
    lang === "np" && event.descriptionNp ? event.descriptionNp : event.description;

  const dateObj = new Date(event.eventDate);
  const day = dateObj.toLocaleDateString("en-US", { day: "2-digit" });
  const month = dateObj.toLocaleDateString("en-US", { month: "short" });

  return (
    <article
      onClick={() => onSelect(event)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E2D6C3] bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#E06D1B]/60 hover:shadow-md"
    >
      {/* Banner Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F4EFE6]">
        {event.bannerUrl ? (
          <img
            src={event.bannerUrl}
            alt={title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F4EFE6] to-[#EAE0D0]">
            <Sparkles className="h-8 w-8 text-[#E06D1B]/70" />
          </div>
        )}

        {/* Date Badge */}
        <div className="absolute left-3 top-3 rounded-xl bg-white/95 px-2.5 py-1.5 text-center shadow-sm backdrop-blur-xs">
          <p className="font-serif text-base font-bold leading-none text-[#2C221E]">
            {day}
          </p>
          <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#E06D1B]">
            {month}
          </p>
        </div>

        {/* Category Pill */}
        <span className="absolute right-3 top-3 rounded-full bg-[#E06D1B] px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-xs">
          {CATEGORY_LABELS[event.category]?.[lang] ?? event.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 font-serif text-base font-bold text-[#2C221E] group-hover:text-[#E06D1B]">
          {title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs text-[#6E5D54]">{desc}</p>

        <div className="mt-auto space-y-1.5 pt-4 text-[11px] text-[#6E5D54]">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#E06D1B]" />
            <span>
              {dateObj.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
          {event.startTime && (
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#E06D1B]" />
              <span>{event.startTime}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#E06D1B]" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
