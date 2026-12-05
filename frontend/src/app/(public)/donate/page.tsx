"use client";

import { useState } from "react";
import { HeartHandshake } from "lucide-react";
import {
  SevaCategories,
  SEVA_OPTIONS,
  SevaOption,
} from "@/components/donate/SevaCategories";
import { DonationForm } from "@/components/donate/DonationForm";
import { BankDetailsCard } from "@/components/donate/BankDetailsCard";

export default function DonatePage() {
  const [selectedSeva, setSelectedSeva] = useState<SevaOption>(SEVA_OPTIONS[0]);

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Page Header */}
      <section className="rounded-2xl border border-[#E2D6C3] bg-gradient-to-r from-[#2C221E] to-[#3D2B22] p-6 text-[#FAF7F2] md:p-8">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-200">
            <HeartHandshake className="h-3.5 w-3.5 text-amber-400" />
            <span>Support Temple Seva &amp; Annadaan</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white md:text-3xl">
            Offer Your Seva to Sri Sri Radha Krishna
          </h1>
          <p className="text-xs leading-relaxed text-amber-100/85 md:text-sm">
            Every contribution helps sustain daily deity worship, free Sunday Love Feast
            prasadam, and spiritual youth programs in Mahendranagar.
          </p>
        </div>
      </section>

      {/* Main Two-Column Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <SevaCategories
            selectedSevaId={selectedSeva.id}
            onSelectSeva={setSelectedSeva}
          />
          <BankDetailsCard />
        </div>

        <div className="lg:col-span-6">
          <DonationForm selectedSeva={selectedSeva} />
        </div>
      </div>
    </div>
  );
}