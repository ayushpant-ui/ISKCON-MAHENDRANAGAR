import { Clock } from "lucide-react";

const dailyAartiSchedule = [
  { name: "Mangala Aarti", time: "4:30 AM", desc: "Morning awakening & Tulasi Puja" },
  { name: "Shringar Darshan & Guru Puja", time: "7:15 AM", desc: "Fresh deity outfit & Bhagavatam class" },
  { name: "Raj Bhoga Aarti", time: "12:30 PM", desc: "Midday royal offering" },
  { name: "Sandhya (Gaura) Aarti", time: "6:30 PM", desc: "Evening kirtan & Gita discourse" },
  { name: "Shayana Aarti", time: "8:15 PM", desc: "Final evening darshan before rest" },
];

export function AartiScheduleCard() {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-[#E2D6C3] bg-white p-5 shadow-xs lg:col-span-5">
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[#E2D6C3] pb-3">
          <Clock className="h-5 w-5 text-[#E06D1B]" />
          <div>
            <h2 className="font-serif text-lg font-bold text-[#2C221E]">
              Daily Temple Schedule
            </h2>
            <p className="text-xs text-muted-foreground">All visitors &amp; families welcome</p>
          </div>
        </div>

        <ul className="divide-y divide-[#E2D6C3]/60">
          {dailyAartiSchedule.map((aarti) => (
            <li key={aarti.name} className="flex items-start justify-between gap-3 py-2.5">
              <div>
                <p className="text-sm font-semibold text-[#2C221E]">{aarti.name}</p>
                <p className="text-xs text-muted-foreground">{aarti.desc}</p>
              </div>
              <span className="shrink-0 rounded-md bg-[#F4EFE6] px-2.5 py-1 text-xs font-semibold text-[#2C221E]">
                {aarti.time}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 rounded-xl bg-[#F4EFE6] p-3 text-xs text-[#2C221E]">
        <span className="font-semibold text-[#E06D1B]">Sunday Love Feast:</span> Every Sunday
        from 11:00 AM – 2:00 PM (Kirtan, Gita Class &amp; Free Maha-Prasadam).
      </div>
    </div>
  );
}