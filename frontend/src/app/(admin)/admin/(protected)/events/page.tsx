"use client";

import { useEffect, useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventItem } from "@/types/event";
import { getEvents, deleteEvent } from "@/lib/events";
import { EventForm } from "@/components/admin/events/EventForm";
import { AdminEventsList } from "@/components/admin/events/AdminEventsList";

export default function AdminEventsPage() {
  const [items, setItems] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadEvents = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getEvents();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load events");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this event and its banner from Cloudinary?")) return;

    try {
      setDeletingId(id);
      await deleteEvent(id);
      setItems((prev) => prev.filter((ev) => ev.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete event");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#2C221E]">
            Festivals &amp; Events Management
          </h1>
          <p className="text-xs text-muted-foreground">
            Publish upcoming festivals, kirtans, and youth programs to the portal.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={loadEvents}
          className="border-[#E2D6C3] bg-white text-xs"
        >
          <RefreshCw
            className={`mr-1.5 h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
          />
          Refresh List
        </Button>
      </div>

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <EventForm onCreated={loadEvents} />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-serif text-lg font-bold text-[#2C221E]">
            Published Events ({items.length})
          </h2>
          <AdminEventsList
            items={items}
            isLoading={isLoading}
            deletingId={deletingId}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}
