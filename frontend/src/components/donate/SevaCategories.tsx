"use client";

import { Utensils, Heart, Sparkles, Landmark, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SevaOption {
  id: string;
  title: string;
  nepaliTitle: string;
  description: string;
  suggestedAmount: number;
  icon: React.ElementType;
}

export const SEVA_OPTIONS: SevaOption[] = [
  {
    id: "annadaan",
    title: "Annadaan Prasadam Seva",
    nepaliTitle: "अन्नदान प्रसाद सेवा",
    description: "Sponsor sanctified Sunday Love Feast and festival prasadam distribution for devotees and visitors.",
    suggestedAmount: 1100,
    icon: Utensils,
  },
  {
    id: "deity-worship",
    title: "Daily Deity & Flower Seva",
    nepaliTitle: "दैनिक अर्चा-विग्रह सेवा",
    description: "Support fresh garlands, incense, ghee lamps, and daily Shringar for Sri Sri Radha Krishna.",
    suggestedAmount: 501,
    icon: Sparkles,
  },
  {
    id: "temple-development",
    title: "Temple Maintenance & Hall",
    nepaliTitle: "मन्दिर निर्माण तथा मर्मत",
    description: "Contribute toward expanding the Mahendranagar preaching center and kirtan hall facilities.",
    suggestedAmount: 2100,
    icon: Landmark,
  },
  {
    id: "youth-gita",
    title: "Bhagavad Gita & Youth Preaching",
    nepaliTitle: "गीता वितरण तथा युवा कार्यक्रम",
    description: "Help distribute Srila Prabhupada's books and organize college & youth value workshops.",
    suggestedAmount: 1001,
    icon: Heart,
  },
];

interface SevaCategoriesProps {
  selectedSevaId: string;
  onSelectSeva: (seva: SevaOption) => void;
}

export function SevaCategories({ selectedSevaId, onSelectSeva }: SevaCategoriesProps) {
  return (
    <div className="space-y-3">
      <div>
        <h2 className="font-serif text-xl font-bold text-[#2C221E]">
          1. Choose Your Seva Offering
        </h2>
        <p className="text-xs text-muted-foreground">
          Select a specific temple service you would like your contribution to support.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {SEVA_OPTIONS.map((seva) => {
          const isSelected = selectedSevaId === seva.id;
          const Icon = seva.icon;

          return (
            <button
              key={seva.id}
              type="button"
              onClick={() => onSelectSeva(seva)}
              className={cn(
                "relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all",
                isSelected
                  ? "border-[#E06D1B] bg-[#F4EFE6] ring-2 ring-[#E06D1B]/20"
                  : "border-[#E2D6C3] bg-white hover:border-[#E06D1B]/50"
              )}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg",
                      isSelected
                        ? "bg-[#E06D1B] text-white"
                        : "bg-[#F4EFE6] text-[#E06D1B]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  {isSelected && (
                    <CheckCircle2 className="h-5 w-5 text-[#E06D1B]" />
                  )}
                </div>

                <div>
                  <h3 className="font-serif text-sm font-bold text-[#2C221E]">
                    {seva.title}
                  </h3>
                  <p className="text-[11px] font-medium text-[#E06D1B]">
                    {seva.nepaliTitle}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {seva.description}
                </p>
              </div>

              <div className="mt-3 border-t border-[#E2D6C3]/60 pt-2 text-xs font-semibold text-[#2C221E]">
                Suggested: NPR {seva.suggestedAmount.toLocaleString()}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}