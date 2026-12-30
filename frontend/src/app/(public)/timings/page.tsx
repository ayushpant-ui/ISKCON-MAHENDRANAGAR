"use client";

import { useState } from "react";
import { Clock, Flame, BookOpen, Sparkles, Sun } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { WEEKLY_TIMINGS, DayKey, AartiSlot } from "@/components/timings/timings-data";
import { cn } from "@/lib/utils";

const DAY_INDEX_MAP: DayKey[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const TYPE_META: Record<
  AartiSlot["type"],
  { icon: typeof Flame; badgeEn: string; badgeNp: string; style: string }
> = {
  aarti: {
    icon: Flame,
    badgeEn: "Aarti",
    badgeNp: "आरती",
    style: "bg-primary/10 text-primary",
  },
  darshan: {
    icon: Sun,
    badgeEn: "Darshan",
    badgeNp: "दर्शन",
    style: "bg-amber-100 text-amber-800",
  },
  class: {
    icon: BookOpen,
    badgeEn: "Class",
    badgeNp: "कक्षा",
    style: "bg-[#1B3B48]/10 text-[#1B3B48]",
  },
  special: {
    icon: Sparkles,
    badgeEn: "Special",
    badgeNp: "विशेष",
    style: "bg-emerald-100 text-emerald-800",
  },
};

export default function TimingsPage() {
  const { lang } = useLanguage();
  const todayKey = DAY_INDEX_MAP[new Date().getDay()];
  const [selectedDay, setSelectedDay] = useState<DayKey>(todayKey);

  const activeSchedule =
    WEEKLY_TIMINGS.find((d) => d.key === selectedDay) ?? WEEKLY_TIMINGS[0];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <section className="rounded-2xl border border-[#E2D6C3] bg-gradient-to-r from-[#2C221E] to-[#3D2B22] p-6 text-[#FAF7F2] md:p-8">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-200">
          <Clock className="h-3.5 w-3.5 text-amber-400" />
          <span>{lang === "np" ? "मन्दिरको समय तालिका" : "Temple Schedule"}</span>
        </div>
        <h1 className="mt-2 font-serif text-2xl font-bold text-white md:text-3xl">
          {lang === "np" ? "आरती र दर्शन समय तालिका" : "Aarti & Darshan Timings"}
        </h1>
        <p className="mt-1 text-xs text-amber-100/85 md:text-sm">
          {lang === "np"
            ? "आइतबारदेखि शनिबारसम्मका दैनिक आरती, दर्शन र सत्संग समयहरू।"
            : "Daily aarti, darshan, and class timings from Sunday through Saturday."}
        </p>
      </section>

      {/* Sunday to Saturday Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {WEEKLY_TIMINGS.map((day) => {
          const isActive = day.key === selectedDay;
          const isToday = day.key === todayKey;
          return (
            <button
              key={day.key}
              type="button"
              onClick={() => setSelectedDay(day.key)}
              className={cn(
                "relative shrink-0 rounded-xl border px-4 py-2 text-xs font-semibold transition",
                isActive
                  ? "border-primary bg-primary text-white shadow-xs"
                  : "border-[#E2D6C3] bg-white text-[#2C221E] hover:border-primary/60"
              )}
            >
              <span className="hidden sm:inline">
                {lang === "np" ? day.labelNp : day.labelEn}
              </span>
              <span className="sm:hidden">
                {lang === "np" ? day.shortNp : day.shortEn}
              </span>
              {isToday && (
                <span
                  className={cn(
                    "ml-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle",
                    isActive ? "bg-white" : "bg-primary"
                  )}
                  title={lang === "np" ? "आज" : "Today"}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Optional Day Highlight Note */}
      {(activeSchedule.noteEn || activeSchedule.noteNp) && (
        <div className="rounded-xl border border-amber-300/70 bg-[#F4EFE6] px-4 py-3 text-xs font-medium text-[#2C221E]">
          {lang === "np" ? activeSchedule.noteNp : activeSchedule.noteEn}
        </div>
      )}

      {/* Schedule List */}
      <div className="overflow-hidden rounded-2xl border border-[#E2D6C3] bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E2D6C3] bg-[#FAF7F2] px-5 py-3">
          <h2 className="font-serif text-base font-bold text-[#2C221E]">
            {lang === "np" ? activeSchedule.labelNp : activeSchedule.labelEn}
            {selectedDay === todayKey && (
              <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 font-sans text-[10px] font-semibold text-primary">
                {lang === "np" ? "आज" : "Today"}
              </span>
            )}
          </h2>
          <span className="text-[11px] text-[#6E5D54]">
            {activeSchedule.slots.length}{" "}
            {lang === "np" ? "कार्यक्रम" : "sessions"}
          </span>
        </div>

        <ul className="divide-y divide-[#E2D6C3]/70">
          {activeSchedule.slots.map((slot) => {
            const meta = TYPE_META[slot.type];
            const Icon = meta.icon;
            return (
              <li
                key={slot.id}
                className="flex flex-col gap-2 px-5 py-4 transition hover:bg-[#FAF7F2]/60 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4EFE6] text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-sm font-bold text-[#2C221E]">
                        {lang === "np" ? slot.nameNp : slot.nameEn}
                      </h3>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          meta.style
                        )}
                      >
                        {lang === "np" ? meta.badgeNp : meta.badgeEn}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#6E5D54]">
                      {lang === "np" ? slot.descNp : slot.descEn}
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded-lg border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-1 font-mono text-xs font-bold text-[#2C221E] sm:shrink-0">
                  {slot.time}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Footer Note */}
      <p className="text-center text-[11px] text-[#6E5D54]">
        {lang === "np"
          ? "चाडपर्व र विशेष उत्सवहरूमा समय तालिका परिवर्तन हुन सक्छ।"
          : "Timings may vary slightly during major festivals and Ekadashi."}
      </p>
    </div>
  );
}
