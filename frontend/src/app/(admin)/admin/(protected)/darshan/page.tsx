"use client";

import { useEffect, useState, useCallback } from "react";
import { Trash2, RefreshCw, Calendar, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DarshanUploadForm } from "@/components/admin/DarshanUploadForm";
import { DailyDarshanItem } from "@/types/darshan";
import { getDarshanList, deleteDarshan } from "@/lib/darshan";

export default function AdminDarshanPage() {
  const [items, setItems] = useState<DailyDarshanItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadItems = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getDarshanList();
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load darshan list");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this Darshan photo from the website and Cloudinary?")) return;

    try {
      setDeletingId(id);
      await deleteDarshan(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete darshan");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#2C221E]">
            Daily Darshan Management
          </h1>
          <p className="text-xs text-muted-foreground">
            Upload daily Shringar Darshan photos or remove older entries.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={loadItems}
          className="border-[#E2D6C3] bg-white text-xs"
        >
          <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
          Refresh List
        </Button>
      </div>

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Upload Form */}
        <div className="lg:col-span-5">
          <DarshanUploadForm onUploaded={loadItems} />
        </div>

        {/* Right: Existing Cloudinary Darshan Photos */}
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-serif text-lg font-bold text-[#2C221E]">
            Published Photos ({items.length})
          </h2>

          {isLoading ? (
            <div className="flex items-center justify-center rounded-2xl border border-[#E2D6C3] bg-white p-12">
              <Loader2 className="h-6 w-6 animate-spin text-[#E06D1B]" />
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2D6C3] bg-white p-10 text-center">
              <Sparkles className="mb-2 h-7 w-7 text-[#E06D1B]" />
              <p className="text-sm font-semibold text-[#2C221E]">No Darshan uploaded yet</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Use the form on the left to publish today&apos;s altar photo.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#E2D6C3] bg-white shadow-xs"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#F4EFE6]">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="space-y-2 p-3.5">
                    <div>
                      <p className="flex items-center gap-1 text-[11px] font-medium text-[#E06D1B]">
                        <Calendar className="h-3 w-3" />
                        {new Date(item.darshanDate || item.createdAt).toLocaleDateString(
                          "en-US",
                          { month: "short", day: "numeric", year: "numeric" }
                        )}
                      </p>
                      <h3 className="truncate font-serif text-sm font-bold text-[#2C221E]">
                        {item.title}
                      </h3>
                      {item.caption && (
                        <p className="line-clamp-1 text-xs text-muted-foreground">
                          {item.caption}
                        </p>
                      )}
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={deletingId === item.id}
                      onClick={() => handleDelete(item.id)}
                      className="w-full border-destructive/30 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                      {deletingId === item.id ? (
                        <>
                          <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                          Deleting...
                        </>
                      ) : (
                        <>
                          <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                          Delete
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
