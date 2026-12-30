"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { RefreshCw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VolunteerItem, VolunteerStatus } from "@/types/volunteer";
import {
  getVolunteers,
  updateVolunteerStatus,
  deleteVolunteer,
} from "@/lib/volunteers";
import { VolunteersTable } from "@/components/admin/volunteers/VolunteersTable";

export default function AdminVolunteersPage() {
  const [items, setItems] = useState<VolunteerItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<VolunteerStatus | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const loadVolunteers = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getVolunteers();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load volunteers");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVolunteers();
  }, [loadVolunteers]);

  const handleUpdateStatus = async (id: string, status: VolunteerStatus) => {
    try {
      setBusyId(id);
      const updated = await updateVolunteerStatus(id, status);
      setItems((prev) => prev.map((v) => (v.id === id ? updated : v)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this volunteer registration?")) return;
    try {
      setBusyId(id);
      await deleteVolunteer(id);
      setItems((prev) => prev.filter((v) => v.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete record");
    } finally {
      setBusyId(null);
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return items.filter((v) => {
      const matchesStatus = statusFilter === "ALL" || v.status === statusFilter;
      const matchesSearch =
        !q ||
        v.fullName.toLowerCase().includes(q) ||
        v.phone.includes(q) ||
        v.sevaArea.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [items, statusFilter, searchQuery]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#2C221E]">
            Volunteers
          </h1>
          <p className="text-xs text-muted-foreground">
            Review and manage devotees who registered for temple seva.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={loadVolunteers}
          className="border-[#E2D6C3] bg-white text-xs"
        >
          <RefreshCw
            className={`mr-1.5 h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2D6C3] bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E5D54]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone, or seva..."
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] py-2 pl-9 pr-3 text-xs focus:border-[#E06D1B] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "PENDING", "APPROVED", "REJECTED"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                statusFilter === st
                  ? "bg-[#E06D1B] text-white"
                  : "border border-[#E2D6C3] bg-[#FAF7F2] text-[#2C221E] hover:border-[#E06D1B]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          {error}
        </div>
      )}

      <VolunteersTable
        items={filteredItems}
        isLoading={isLoading}
        busyId={busyId}
        onUpdateStatus={handleUpdateStatus}
        onDelete={handleDelete}
      />
    </div>
  );
}
