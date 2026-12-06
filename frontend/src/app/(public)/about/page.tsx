import { MapPin } from "lucide-react";
import { AboutMissionSection } from "@/components/about/AboutMissionSection";
import { TempleMapCard } from "@/components/about/TempleMapCard";
import { VisitorGuidelines } from "@/components/about/VisitorGuidelines";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Page Header */}
      <section className="rounded-2xl border border-[#E2D6C3] bg-gradient-to-r from-[#2C221E] to-[#1B3B48] p-6 text-[#FAF7F2] md:p-8">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-200">
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
            <span>Bhimdatta, Mahendranagar • Kanchanpur</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white md:text-3xl">
            About ISKCON Mahendranagar &amp; How to Visit
          </h1>
          <p className="text-xs leading-relaxed text-amber-100/85 md:text-sm">
            Discover our mission, daily temple atmosphere, and exact map directions to join us for
            kirtan, Bhagavad Gita classes, and prasadam.
          </p>
        </div>
      </section>

      {/* Interactive Map & Address Card */}
      <TempleMapCard />

      {/* Temple Story, Quote & Core Pillars */}
      <AboutMissionSection />

      {/* Visitor Etiquette */}
      <VisitorGuidelines />
    </div>
  );
}