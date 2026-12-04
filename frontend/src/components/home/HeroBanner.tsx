import Link from "next/link";
import { Sparkles, HeartHandshake, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-amber-200/80 bg-gradient-to-br from-[#2C221E] via-[#3D2B22] to-[#1B3B48] p-6 text-[#FAF7F2] shadow-sm md:p-10">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#E06D1B]/20 blur-3xl" />

      <div className="relative z-10 max-w-2xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
          <Sun className="h-3.5 w-3.5 text-amber-400" />
          <span>Hare Krishna • Bhimdatta, Mahendranagar</span>
        </div>

        <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
          Experience Peace, Devotion &amp; Spiritual Wisdom
        </h1>

        <p className="text-sm leading-relaxed text-amber-100/85 md:text-base">
          Welcome to the official digital portal of ISKCON Mahendranagar. Join us for daily
          temple darshan, soulful kirtans, Bhagavad Gita classes, and community prasadam seva.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            render={<Link href="/darshan" />}
            className="bg-[#E06D1B] text-white hover:bg-[#c95e14]"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Today&apos;s Darshan
          </Button>

          <Button
            render={<Link href="/donate" />}
            variant="outline"
            className="border-amber-300/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
          >
            <HeartHandshake className="mr-2 h-4 w-4" />
            Support Temple Seva
          </Button>
        </div>
      </div>
    </section>
  );
}