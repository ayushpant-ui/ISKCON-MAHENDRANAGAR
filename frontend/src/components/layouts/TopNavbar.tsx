"use client";

import { useLanguage } from "@/context/LanguageContext";

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="inline-flex items-center rounded-full border border-[#E2D6C3] bg-[#FAF7F2] p-0.5 text-xs font-semibold">
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === "en"
            ? "bg-[#E06D1B] text-white"
            : "text-[#2C221E] hover:text-[#E06D1B]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("np")}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === "np"
            ? "bg-[#E06D1B] text-white"
            : "text-[#2C221E] hover:text-[#E06D1B]"
        }`}
      >
        NP
      </button>
    </div>
  );
}
