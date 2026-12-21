"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { RefreshCw, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DonationItem, PaymentStatus } from "@/types/donation";
import {
  getDonations,
  updateDonationStatus,
  deleteDonation,
} from "@/lib/donations";
import { DonationStatsCards } from "@/components/admin/donations/DonationStatsCards";
import { DonationFiltersBar } from "@/components/admin/donations/DonationFiltersBar";
import { DonationsTable } from "@/components/admin/donations/DonationsTable";
import { DonationDetailModal } from "@/components/admin/donations/DonationDetailModal";
import { METHOD_LABELS } from "@/components/admin/donations/donation-constants";

export default function AdminDonationsPage() {
  const [items, setItems] = useState<DonationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [selectedDonation, setSelectedDonation] = useState<DonationItem | null>(
    null
  );

  const loadDonations = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getDonations();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load donation records"
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDonations();
  }, [loadDonations]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return items.filter((item) => {
      const matchesStatus =
        statusFilter === "ALL" || item.paymentStatus === statusFilter;
      const matchesSearch =
        !q ||
        item.receiptNo.toLowerCase().includes(q) ||
        item.donorName.toLowerCase().includes(q) ||
        item.sevaTitle.toLowerCase().includes(q) ||
        item.phone.includes(q) ||
        (item.transactionId && item.transactionId.toLowerCase().includes(q));
      return matchesStatus && matchesSearch;
    });
  }, [items, statusFilter, searchQuery]);

  const stats = useMemo(
    () =>
      items.reduce(
        (acc, d) => {
          acc.totalCount += 1;
          if (d.paymentStatus === "VERIFIED" || d.paymentStatus === "COMPLETED") {
            acc.verifiedAmount += d.amount;
          }
          if (d.paymentStatus === "PENDING") acc.pendingCount += 1;
          return acc;
        },
        { totalCount: 0, verifiedAmount: 0, pendingCount: 0 }
      ),
    [items]
  );

  const handleStatusChange = async (id: string, nextStatus: PaymentStatus) => {
    try {
      setUpdatingId(id);
      setError(null);
      const updated = await updateDonationStatus(id, nextStatus);
      setItems((prev) =>
        prev.map((d) => (d.id === id ? { ...d, ...updated } : d))
      );
      if (selectedDonation?.id === id) {
        setSelectedDonation((prev) => (prev ? { ...prev, ...updated } : null));
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update payment status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this donation record permanently?")) return;
    try {
      setUpdatingId(id);
      await deleteDonation(id);
      setItems((prev) => prev.filter((d) => d.id !== id));
      if (selectedDonation?.id === id) setSelectedDonation(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete record");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "Receipt No",
      "Date",
      "Donor Name",
      "Phone",
      "Email",
      "Seva",
      "Amount (NPR)",
      "Method",
      "Status",
      "Transaction ID",
      "Gotra / Note",
    ];
    const rows = filteredItems.map((d) => [
      d.receiptNo,
      new Date(d.createdAt).toISOString().split("T")[0],
      `"${d.donorName.replace(/"/g, '""')}"`,
      d.phone,
      d.email || "",
      `"${d.sevaTitle.replace(/"/g, '""')}"`,
      d.amount,
      METHOD_LABELS[d.paymentMethod] || d.paymentMethod,
      d.paymentStatus,
      d.transactionId || "",
      `"${(d.gotraOrNote || "").replace(/"/g, '""')}"`,
    ]);

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `iskcon-donations-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#2C221E]">
            Seva &amp; Donations
          </h1>
          <p className="text-xs text-muted-foreground">
            Verify eSewa, Khalti, Fonepay QR, and bank transfer offerings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            disabled={filteredItems.length === 0}
            className="border-[#E2D6C3] bg-white text-xs"
          >
            <Download className="mr-1.5 h-3.5 w-3.5" />
            Export CSV
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={loadDonations}
            className="border-[#E2D6C3] bg-white text-xs"
          >
            <RefreshCw
              className={`mr-1.5 h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </div>

      <DonationStatsCards
        verifiedAmount={stats.verifiedAmount}
        pendingCount={stats.pendingCount}
        totalCount={stats.totalCount}
      />

      <DonationFiltersBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      />

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          {error}
        </div>
      )}

      <DonationsTable
        items={filteredItems}
        isLoading={isLoading}
        hasActiveFilters={Boolean(searchQuery) || statusFilter !== "ALL"}
        updatingId={updatingId}
        onStatusChange={handleStatusChange}
        onView={setSelectedDonation}
        onDelete={handleDelete}
      />

      {selectedDonation && (
        <DonationDetailModal
          donation={selectedDonation}
          isUpdating={updatingId === selectedDonation.id}
          onClose={() => setSelectedDonation(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}
