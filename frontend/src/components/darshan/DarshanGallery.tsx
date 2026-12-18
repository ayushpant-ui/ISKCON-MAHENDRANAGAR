"use client";

import { useEffect, useState, useCallback } from "react";
import { Calendar, Search, RefreshCw, Sparkles, Maximize2, X } from "lucide-react";
import { DailyDarshanItem } from "@/types/darshan";
import  { resolveImageUrl } from "@/components/home/DailyDarshanCard";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export function DarshanGallery() {
  const [items, setItems] = useState<DailyDarshanItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activePhoto, setActivePhoto] = useState<DailyDarshanItem | null>(null);

  const loadDarshanArchive = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const res = await fetch(`${API_BASE_URL}/darshan`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Could not load Darshan gallery");

      const data = await res.json();
      const list: DailyDarshanItem[] = Array.isArray(data)
        ? data
        : data?.items ?? [];

      setItems(list);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to connect to temple server"
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDarshanArchive();
  }, [loadDarshanArchive]);

  const filteredItems = items.filter((item) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      (item.caption && item.caption.toLowerCase().includes(q))
    );
  });

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "short",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div className="space-y-6">
      {/* Filter & Refresh Toolbar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2D6C3] bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by festival, tithi, or shringar..."
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] py-2 pl-9 pr-4 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={loadDarshanArchive}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#2C221E] transition hover:border-[#E06D1B]"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
          Refresh Gallery
        </button>
      </div>

      {/* Loading Skeletons */}
      {isLoading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-72 animate-pulse rounded-2xl border border-[#E2D6C3] bg-[#F4EFE6]"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-6 text-center text-sm text-destructive">
          {error}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2D6C3] bg-white p-12 text-center">
          <Sparkles className="mb-2 h-8 w-8 text-[#E06D1B]" />
          <h3 className="font-serif text-lg font-bold text-[#2C221E]">
            No Darshan Photos Found
          </h3>
          <p className="mt-1 max-w-md text-xs text-muted-foreground">
            {searchQuery
              ? "Try clearing your search filter to view all archived darshans."
              : "New deity darshan photos uploaded from the admin dashboard will appear here automatically."}
          </p>
        </div>
      ) : (
        /* Darshan Photo Grid */
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-[#E2D6C3] bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#E06D1B]/60 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
                <img
                  src={resolveImageUrl(item.imageUrl)}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {idx === 0 && !searchQuery && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#E06D1B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow">
                    Latest Darshan
                  </span>
                )}

                <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>

              <div className="space-y-1.5 p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#E06D1B]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{formatDate(item.darshanDate || item.createdAt)}</span>
                </div>

                <h3 className="font-serif text-base font-bold text-[#2C221E] line-clamp-1">
                  {item.title}
                </h3>

                {item.caption && (
                  <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">
                    {item.caption}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-amber-200/30 bg-[#1E1613] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={resolveImageUrl(activePhoto.imageUrl)}
              alt={activePhoto.title}
              className="max-h-[75vh] w-auto object-contain"
            />

            <div className="border-t border-white/10 bg-[#2C221E] p-4 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-lg font-bold">
                  {activePhoto.title}
                </h3>
                <span className="text-xs text-amber-200">
                  {formatDate(activePhoto.darshanDate || activePhoto.createdAt)}
                </span>
              </div>
              {activePhoto.caption && (
                <p className="mt-1 text-xs text-amber-100/80">
                  {activePhoto.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
