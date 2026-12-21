"use client";

import { Search } from "lucide-react";
import { PaymentStatus } from "@/types/donation";

const STATUS_OPTIONS: (PaymentStatus | "ALL")[] = [
  "ALL",
  "PENDING",
  "VERIFIED",
  "COMPLETED",
  "FAILED",
];

interface DonationFiltersBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: PaymentStatus | "ALL";
  onStatusChange: (status: PaymentStatus | "ALL") => void;
}

export function DonationFiltersBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
}: DonationFiltersBarProps) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2D6C3] bg-white p-4 sm:flex-row sm:items-center">
      <div className="relative max-w-md flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search receipt, donor, phone, txn ID..."
          className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] py-2 pl-9 pr-3 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => onStatusChange(status)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              statusFilter === status
                ? "bg-[#E06D1B] text-white"
                : "border border-[#E2D6C3] bg-[#FAF7F2] text-[#2C221E] hover:border-[#E06D1B]"
            }`}
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  );
}
