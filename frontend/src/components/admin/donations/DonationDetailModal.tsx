"use client";

import { CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DonationItem, PaymentStatus } from "@/types/donation";
import { METHOD_LABELS } from "./donation-constants";

interface DonationDetailModalProps {
  donation: DonationItem;
  isUpdating: boolean;
  onClose: () => void;
  onStatusChange: (id: string, nextStatus: PaymentStatus) => void;
}

export function DonationDetailModal({
  donation,
  isUpdating,
  onClose,
  onStatusChange,
}: DonationDetailModalProps) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[#E2D6C3] bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex items-start justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#E06D1B]">
              Seva Receipt Details
            </p>
            <h2 className="font-serif text-lg font-bold text-[#2C221E]">
              {donation.receiptNo}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-muted-foreground hover:bg-[#F4EFE6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <dl className="space-y-2.5 text-xs">
          <div className="flex justify-between gap-4 border-b border-[#E2D6C3]/60 pb-2">
            <dt className="text-muted-foreground">Donor Name</dt>
            <dd className="font-semibold text-[#2C221E]">{donation.donorName}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-[#E2D6C3]/60 pb-2">
            <dt className="text-muted-foreground">Phone</dt>
            <dd className="text-[#2C221E]">{donation.phone}</dd>
          </div>
          {donation.email && (
            <div className="flex justify-between gap-4 border-b border-[#E2D6C3]/60 pb-2">
              <dt className="text-muted-foreground">Email</dt>
              <dd className="text-[#2C221E]">{donation.email}</dd>
            </div>
          )}
          <div className="flex justify-between gap-4 border-b border-[#E2D6C3]/60 pb-2">
            <dt className="text-muted-foreground">Seva Offering</dt>
            <dd className="font-medium text-[#2C221E]">{donation.sevaTitle}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-[#E2D6C3]/60 pb-2">
            <dt className="text-muted-foreground">Amount</dt>
            <dd className="font-bold text-[#2C221E]">
              {donation.currency} {donation.amount.toLocaleString("en-IN")}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-[#E2D6C3]/60 pb-2">
            <dt className="text-muted-foreground">Payment Method</dt>
            <dd className="text-[#2C221E]">
              {METHOD_LABELS[donation.paymentMethod]}
            </dd>
          </div>
          {donation.transactionId && (
            <div className="flex justify-between gap-4 border-b border-[#E2D6C3]/60 pb-2">
              <dt className="text-muted-foreground">Transaction ID</dt>
              <dd className="font-mono text-[#2C221E]">{donation.transactionId}</dd>
            </div>
          )}
          {donation.gotraOrNote && (
            <div className="pt-1">
              <dt className="mb-1 text-muted-foreground">Gotra / Sankalpa Note</dt>
              <dd className="rounded-xl bg-[#FAF7F2] p-3 text-[#2C221E]">
                {donation.gotraOrNote}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-5 flex justify-end gap-2">
          {donation.paymentStatus !== "VERIFIED" && (
            <Button
              type="button"
              size="sm"
              disabled={isUpdating}
              onClick={() => onStatusChange(donation.id, "VERIFIED")}
              className="bg-emerald-600 text-xs text-white hover:bg-emerald-700"
            >
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
              Verify Receipt
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            className="border-[#E2D6C3] text-xs"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
