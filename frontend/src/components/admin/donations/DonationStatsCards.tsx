"use client";

import { CheckCircle2, Clock, HeartHandshake } from "lucide-react";

interface DonationStatsCardsProps {
  verifiedAmount: number;
  pendingCount: number;
  totalCount: number;
}

export function DonationStatsCards({
  verifiedAmount,
  pendingCount,
  totalCount,
}: DonationStatsCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl border border-[#E2D6C3] bg-white p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">Verified / Completed</p>
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        </div>
        <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">
          NPR {verifiedAmount.toLocaleString("en-IN")}
        </p>
      </div>

      <div className="rounded-2xl border border-[#E2D6C3] bg-white p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">Pending Verification</p>
          <Clock className="h-4 w-4 text-[#E06D1B]" />
        </div>
        <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">
          {pendingCount}
        </p>
      </div>

      <div className="rounded-2xl border border-[#E2D6C3] bg-white p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">Total Seva Receipts</p>
          <HeartHandshake className="h-4 w-4 text-[#E06D1B]" />
        </div>
        <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">
          {totalCount}
        </p>
      </div>
    </div>
  );
}
