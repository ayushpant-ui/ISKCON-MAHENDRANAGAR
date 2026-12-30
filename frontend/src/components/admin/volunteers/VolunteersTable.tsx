"use client";

import { CheckCircle2, XCircle, Trash2, Loader2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VolunteerItem, VolunteerStatus } from "@/types/volunteer";

const STATUS_STYLES: Record<VolunteerStatus, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  APPROVED: "bg-emerald-100 text-emerald-800",
  REJECTED: "bg-red-100 text-red-800",
};

interface VolunteersTableProps {
  items: VolunteerItem[];
  isLoading: boolean;
  busyId: string | null;
  onUpdateStatus: (id: string, status: VolunteerStatus) => void;
  onDelete: (id: string) => void;
}

export function VolunteersTable({
  items,
  isLoading,
  busyId,
  onUpdateStatus,
  onDelete,
}: VolunteersTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-[#E2D6C3] bg-white p-12">
        <Loader2 className="h-6 w-6 animate-spin text-[#E06D1B]" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2D6C3] bg-white p-12 text-center">
        <Users className="mb-2 h-8 w-8 text-[#E06D1B]" />
        <p className="text-sm font-semibold text-[#2C221E]">
          No volunteer registrations found
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#E2D6C3] bg-white shadow-xs">
      <table className="w-full min-w-[780px] text-left text-xs">
        <thead className="border-b border-[#E2D6C3] bg-[#FAF7F2] text-[11px] font-semibold uppercase tracking-wide text-[#6E5D54]">
          <tr>
            <th className="px-4 py-3">Volunteer</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Seva Area</th>
            <th className="px-4 py-3">Availability</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2D6C3]/60">
          {items.map((v) => (
            <tr key={v.id} className="hover:bg-[#FAF7F2]/60">
              <td className="px-4 py-3">
                <p className="font-semibold text-[#2C221E]">{v.fullName}</p>
                {v.address && (
                  <p className="text-[11px] text-[#6E5D54]">{v.address}</p>
                )}
              </td>
              <td className="px-4 py-3">
                <p className="font-mono text-[#2C221E]">{v.phone}</p>
                {v.email && (
                  <p className="text-[11px] text-[#6E5D54]">{v.email}</p>
                )}
              </td>
              <td className="px-4 py-3 font-medium text-[#2C221E]">
                {v.sevaArea.replace(/_/g, " ")}
              </td>
              <td className="px-4 py-3 text-[#6E5D54]">{v.availability}</td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${STATUS_STYLES[v.status]}`}
                >
                  {v.status}
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                <div className="inline-flex items-center gap-1.5">
                  {v.status !== "APPROVED" && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={busyId === v.id}
                      onClick={() => onUpdateStatus(v.id, "APPROVED")}
                      className="h-7 border-emerald-300 px-2 text-[11px] text-emerald-700 hover:bg-emerald-50"
                      title="Approve"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  {v.status !== "REJECTED" && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={busyId === v.id}
                      onClick={() => onUpdateStatus(v.id, "REJECTED")}
                      className="h-7 border-amber-300 px-2 text-[11px] text-amber-700 hover:bg-amber-50"
                      title="Reject"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busyId === v.id}
                    onClick={() => onDelete(v.id)}
                    className="h-7 border-destructive/30 px-2 text-[11px] text-destructive hover:bg-destructive/10"
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
