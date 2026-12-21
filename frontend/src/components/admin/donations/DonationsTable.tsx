"use client";

import {
  CheckCircle2,
  XCircle,
  Eye,
  Trash2,
  Loader2,
  HeartHandshake,
} from "lucide-react";
import { DonationItem, PaymentStatus } from "@/types/donation";
import { METHOD_LABELS, STATUS_STYLES } from "./donation-constants";

interface DonationsTableProps {
  items: DonationItem[];
  isLoading: boolean;
  hasActiveFilters: boolean;
  updatingId: string | null;
  onStatusChange: (id: string, nextStatus: PaymentStatus) => void;
  onView: (donation: DonationItem) => void;
  onDelete: (id: string) => void;
}

export function DonationsTable({
  items,
  isLoading,
  hasActiveFilters,
  updatingId,
  onStatusChange,
  onView,
  onDelete,
}: DonationsTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2D6C3] bg-white shadow-xs">
      {isLoading ? (
        <div className="flex items-center justify-center p-12">
          <Loader2 className="h-6 w-6 animate-spin text-[#E06D1B]" />
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center">
          <HeartHandshake className="mb-2 h-8 w-8 text-[#E06D1B]" />
          <p className="text-sm font-semibold text-[#2C221E]">
            No donation records found
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {hasActiveFilters
              ? "Try clearing your search or status filter."
              : "Seva offerings submitted by devotees will appear here."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E2D6C3] bg-[#FAF7F2] text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Receipt</th>
                <th className="px-4 py-3">Donor</th>
                <th className="px-4 py-3">Seva</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2D6C3]/60">
              {items.map((d) => (
                <tr key={d.id} className="hover:bg-[#FAF7F2]/60">
                  <td className="whitespace-nowrap px-4 py-3 font-mono font-medium text-[#2C221E]">
                    {d.receiptNo}
                    <div className="font-sans text-[10px] font-normal text-muted-foreground">
                      {new Date(d.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#2C221E]">{d.donorName}</p>
                    <p className="text-[11px] text-muted-foreground">{d.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-[#2C221E]">{d.sevaTitle}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-[#2C221E]">
                    {d.currency} {d.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                    {METHOD_LABELS[d.paymentMethod] || d.paymentMethod}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                        STATUS_STYLES[d.paymentStatus]
                      }`}
                    >
                      {d.paymentStatus}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      {d.paymentStatus === "PENDING" && (
                        <>
                          <button
                            type="button"
                            disabled={updatingId === d.id}
                            onClick={() => onStatusChange(d.id, "VERIFIED")}
                            title="Verify Payment"
                            className="rounded-lg p-1.5 text-emerald-700 hover:bg-emerald-50"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            disabled={updatingId === d.id}
                            onClick={() => onStatusChange(d.id, "FAILED")}
                            title="Mark Failed"
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => onView(d)}
                        title="View Details"
                        className="rounded-lg p-1.5 text-[#2C221E] hover:bg-[#F4EFE6]"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        disabled={updatingId === d.id}
                        onClick={() => onDelete(d.id)}
                        title="Delete Record"
                        className="rounded-lg p-1.5 text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
