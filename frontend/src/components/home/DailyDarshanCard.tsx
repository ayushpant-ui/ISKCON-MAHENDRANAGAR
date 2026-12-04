import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DailyDarshanCardProps {
  imageUrl?: string;
  title?: string;
  updatedLabel?: string;
}

export function DailyDarshanCard({
  imageUrl,
  title = "Sri Sri Radha Krishna Shringar",
  updatedLabel = "Updated Morning",
}: DailyDarshanCardProps) {
  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2D6C3] bg-[#F4EFE6] p-5 shadow-xs lg:col-span-7">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#E06D1B]">
              Mangala &amp; Shringar
            </span>
            <h2 className="font-serif text-xl font-bold text-[#2C221E]">
              Today&apos;s Temple Darshan
            </h2>
          </div>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
            {updatedLabel}
          </span>
        </div>

        {/* Arch-style Deity Frame */}
        <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-t-3xl rounded-b-xl border border-amber-300/60 bg-gradient-to-b from-amber-100/70 to-amber-200/40 text-center">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="p-6">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#E06D1B]/15 text-2xl text-[#E06D1B]">
                ॐ
              </div>
              <p className="font-serif text-base font-semibold text-[#2C221E]">{title}</p>
              <p className="mt-1 max-w-sm text-xs text-muted-foreground">
                Pass <code>imageUrl</code> from your NestJS API to display today&apos;s altar photo.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#E2D6C3] pt-4">
        <p className="text-xs text-muted-foreground">
          Darshan opens daily from 4:30 AM – 1:00 PM &amp; 4:00 PM – 8:30 PM
        </p>
        <Button
          render={<Link href="/darshan" />}
          variant="ghost"
          size="sm"
          className="text-[#E06D1B] hover:bg-amber-100/60 hover:text-[#c95e14]"
        >
          Full Gallery
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}