"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Sparkles, Calendar, ArrowRight, RefreshCw, Maximize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DailyDarshanItem } from "@/types/darshan";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export function resolveImageUrl(imageUrl: string): string {
  if (!imageUrl) return "";
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }
  return `${BACKEND_ORIGIN}${imageUrl.startsWith("/") ? "" : "/"}${imageUrl}`;
}

export function DailyDarshanCard() {
  const [darshan, setDarshan] = useState<DailyDarshanItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const fetchLatestDarshan = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${API_BASE_URL}/darshan?limit=1`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Failed to fetch darshan");

      const data = await res.json();
      const latest: DailyDarshanItem | null = Array.isArray(data)
        ? data[0] ?? null
        : data?.items?.[0] ?? data ?? null;

      setDarshan(latest);
    } catch {
      setDarshan(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLatestDarshan();

    // Auto-refresh when user switches back to this browser tab after admin uploads
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        fetchLatestDarshan();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [fetchLatestDarshan]);

  const formattedDate = darshan
    ? new Date(darshan.darshanDate || darshan.createdAt).toLocaleDateString(
        "en-US",
        {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        }
      )
    : null;

  return (
    <>
      <div className="flex flex-col justify-between rounded-2xl border border-[#E2D6C3] bg-white p-5 shadow-xs lg:col-span-7">
        {/* Card Header */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E06D1B]">
              Mangala &amp; Shringar
            </span>
            <h2 className="font-serif text-xl font-bold text-[#2C221E]">
              Today&apos;s Temple Darshan
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {formattedDate && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F4EFE6] px-3 py-1 text-[11px] font-medium text-[#2C221E]">
                <Calendar className="h-3 w-3 text-[#E06D1B]" />
                {formattedDate}
              </span>
            )}
            <button
              type="button"
              onClick={fetchLatestDarshan}
              title="Refresh Darshan"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2D6C3] bg-[#FAF7F2] text-[#2C221E] transition hover:border-[#E06D1B] hover:text-[#E06D1B]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Image Frame */}
        <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E2D6C3] bg-gradient-to-br from-[#FBF3D5] via-[#F6E6B4] to-[#EED595]">
          {isLoading && !darshan ? (
            <div className="flex h-full w-full animate-pulse flex-col items-center justify-center gap-2 text-amber-800/70">
              <Sparkles className="h-7 w-7 animate-bounce text-[#E06D1B]" />
              <span className="text-xs font-medium">
                Loading Sri Sri Radha Krishna Darshan...
              </span>
            </div>
          ) : darshan ? (
            <>
              <img
                src={resolveImageUrl(darshan.imageUrl)}
                alt={darshan.title}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />

              {/* Subtle Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                <p className="font-serif text-base font-bold leading-snug">
                  {darshan.title}
                </p>
                {darshan.caption && (
                  <p className="mt-0.5 line-clamp-1 text-xs text-amber-100/90">
                    {darshan.caption}
                  </p>
                )}
              </div>

              {/* Fullscreen Zoom Button */}
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label="View full darshan photo"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-90 backdrop-blur-xs transition hover:bg-black/75"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </>
          ) : (
            /* Devotional Placeholder before first admin upload */
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <span className="font-serif text-4xl font-bold text-[#E06D1B]">
                ॐ
              </span>
              <p className="mt-2 font-serif text-base font-bold text-[#2C221E]">
                Sri Sri Radha Krishna Darshan
              </p>
              <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                Today&apos;s altar photograph will appear here as soon as the
                temple pujari publishes Morning Shringar Darshan.
              </p>
            </div>
          )}
        </div>

        {/* Card Footer Actions */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2D6C3]/70 pt-3">
          <p className="text-xs text-muted-foreground">
            Hare Krishna Maha-Mantra • ISKCON Mahendranagar
          </p>

          <Button
            render={<Link href="/darshan" />}
            nativeButton={false}
            variant="outline"
            size="sm"
            className="border-[#E2D6C3] bg-[#FAF7F2] text-xs font-semibold text-[#2C221E] hover:border-[#E06D1B] hover:bg-[#F4EFE6]"
          >
            View Darshan Archive
            <ArrowRight className="ml-1.5 h-3.5 w-3.5 text-[#E06D1B]" />
          </Button>
        </div>
      </div>

      {/* Lightbox Modal for Fullscreen Deity Darshan */}
      {isLightboxOpen && darshan && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-amber-200/30 bg-[#1E1613] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close modal"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={resolveImageUrl(darshan.imageUrl)}
              alt={darshan.title}
              className="max-h-[75vh] w-auto object-contain"
            />

            <div className="border-t border-white/10 bg-[#2C221E] p-4 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-lg font-bold">{darshan.title}</h3>
                {formattedDate && (
                  <span className="text-xs text-amber-200">{formattedDate}</span>
                )}
              </div>
              {darshan.caption && (
                <p className="mt-1 text-xs text-amber-100/80">{darshan.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
