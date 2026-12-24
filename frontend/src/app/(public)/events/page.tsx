"use client";

import { useEffect, useState, useMemo } from "react";
import { Loader2, CalendarDays } from "lucide-react";
import { EventCategory, EventItem } from "@/types/event";
import { getEvents } from "@/lib/events";
import { useLanguage } from "@/context/LanguageContext";
import { EventsFilterBar } from "@/components/events/EventsFilterBar";
import { EventCard } from "@/components/events/EventCard";
import { EventDetailModal } from "@/components/events/EventDetailModal";

export default function EventsPage() {
  const { lang } = useLanguage();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | "ALL">("ALL");
  const [activeEvent, setActiveEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getEvents();
        setEvents(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load events");
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return events.filter((ev) => {
      const matchesCat =
        selectedCategory === "ALL" || ev.category === selectedCategory;
      const matchesSearch =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        (ev.titleNp && ev.titleNp.toLowerCase().includes(q)) ||
        ev.venue.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [events, selectedCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-[#2C221E] md:text-3xl">
          {lang === "np" ? "पर्व र कार्यक्रमहरू" : "Festivals & Events"}
        </h1>
        <p className="mt-1 text-sm text-[#6E5D54]">
          {lang === "np"
            ? "श्री श्री राधा कृष्ण मन्दिरका आगामी उत्सव, कीर्तन र सत्संग कार्यक्रमहरू।"
            : "Upcoming celebrations, kirtans, youth sessions, and temple gatherings."}
        </p>
      </div>

      <EventsFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center rounded-2xl border border-[#E2D6C3] bg-white p-14">
          <Loader2 className="h-6 w-6 animate-spin text-[#E06D1B]" />
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2D6C3] bg-white p-14 text-center">
          <CalendarDays className="mb-2 h-8 w-8 text-[#E06D1B]" />
          <p className="text-sm font-semibold text-[#2C221E]">
            {lang === "np" ? "कुनै कार्यक्रम भेटिएन" : "No upcoming events found"}
          </p>
          <p className="mt-1 text-xs text-[#6E5D54]">
            {lang === "np"
              ? "कृपया पछि फेरि जाँच गर्नुहोस् वा खोज फिल्टर परिवर्तन गर्नुहोस्।"
              : "Check back soon or try clearing your filters."}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onSelect={setActiveEvent}
            />
          ))}
        </div>
      )}

      {activeEvent && (
        <EventDetailModal
          event={activeEvent}
          onClose={() => setActiveEvent(null)}
        />
      )}
    </div>
  );
}
