import Link from "next/link";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LocationStrip() {
  return (
    <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E2D6C3] bg-[#F4EFE6] p-5 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E06D1B] text-white">
          <MapPin className="h-4 w-4" />
        </div>
        <div>
          <h3 className="font-serif text-base font-bold text-[#2C221E]">
            Visit ISKCON Mahendranagar Center
          </h3>
          <p className="text-xs text-muted-foreground">
            Bhimdatta Municipality, Mahendranagar, Kanchanpur, Sudurpashchim Province, Nepal
          </p>
        </div>
      </div>

      <Button
        render={<Link href="/about" />}
        variant="outline"
        size="sm"
        className="border-[#C59B27] bg-white text-[#2C221E] hover:bg-amber-50"
      >
        Directions &amp; Contact
      </Button>
    </section>
  );
}