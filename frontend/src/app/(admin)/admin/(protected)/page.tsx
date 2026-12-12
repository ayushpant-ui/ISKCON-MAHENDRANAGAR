import { DarshanUploadForm } from "@/components/admin/DarshanUploadForm";

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-[#2C221E]">
          Dashboard Overview
        </h1>
        <p className="text-xs text-muted-foreground">
          Manage daily deity darshan, upcoming festivals, and temple seva records.
        </p>
      </div>

      {/* Quick KPI Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E2D6C3] bg-white p-5">
          <p className="text-xs text-muted-foreground">Total Seva Offerings</p>
          <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">
            NPR 0
          </p>
          <p className="mt-1 text-[11px] text-[#E06D1B]">Connect /donations/stats</p>
        </div>

        <div className="rounded-2xl border border-[#E2D6C3] bg-white p-5">
          <p className="text-xs text-muted-foreground">Upcoming Festivals</p>
          <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">0</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Active registrations</p>
        </div>

        <div className="rounded-2xl border border-[#E2D6C3] bg-white p-5">
          <p className="text-xs text-muted-foreground">Darshan Archive</p>
          <p className="mt-1 font-serif text-2xl font-bold text-[#2C221E]">0</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Photos uploaded</p>
        </div>
      </div>

      <div className="max-w-xl">
        <DarshanUploadForm />
      </div>
    </div>
  );
}