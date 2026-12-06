import { Info } from "lucide-react";

const guidelines = [
  "Please remove footwear at the designated shoe stand before entering the temple hall.",
  "Modest, respectful attire is appreciated when visiting the deity altar.",
  "Maintain peaceful silence during Japa meditation and Bhagavad Gita classes.",
  "Photography of the deities is warmly welcome during Darshan hours (please avoid flash).",
  "Everyone is invited to stay for complimentary Maha-Prasadam during the Sunday Love Feast.",
];

export function VisitorGuidelines() {
  return (
    <section className="rounded-2xl border border-[#E2D6C3] bg-[#F4EFE6] p-6">
      <div className="mb-3 flex items-center gap-2">
        <Info className="h-5 w-5 text-[#E06D1B]" />
        <h2 className="font-serif text-lg font-bold text-[#2C221E]">
          First-Time Visitor Guidelines
        </h2>
      </div>

      <ul className="grid gap-2.5 sm:grid-cols-2">
        {guidelines.map((rule) => (
          <li
            key={rule}
            className="flex items-start gap-2 rounded-xl bg-white/80 p-3 text-xs leading-relaxed text-[#2C221E]"
          >
            <span className="mt-0.5 font-bold text-[#E06D1B]">•</span>
            <span>{rule}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}