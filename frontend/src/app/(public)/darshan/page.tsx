import { Sparkles } from "lucide-react";
import { DarshanGallery } from "@/components/darshan/DarshanGallery";

export default function DarshanPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Page Header */}
      <section className="rounded-2xl border border-[#E2D6C3] bg-gradient-to-r from-[#2C221E] to-[#3D2B22] p-6 text-[#FAF7F2] md:p-8">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Sri Sri Radha Krishna Mandir • Daily Altar</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white md:text-3xl">
            Daily Shringar Darshan Gallery
          </h1>
          <p className="text-xs leading-relaxed text-amber-100/85 md:text-sm">
            Take sacred darshan of Their Lordships Sri Sri Radha Krishna from
            ISKCON Mahendranagar, updated daily after Mangala &amp; Shringar Aarti.
          </p>
        </div>
      </section>

      {/* Live Gallery */}
      <DarshanGallery />
    </div>
  );
}
