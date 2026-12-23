export type Lang = "en" | "np";

export const translations = {
  en: {
    "nav.home": "Home",
    "nav.darshan": "Daily Darshan",
    "nav.events": "Events",
    "nav.donate": "Seva & Donate",
    "hero.title": "Welcome to ISKCON Mahendranagar",
    "darshan.heading": "Today's Temple Darshan",
    "darshan.archive": "View Darshan Archive",
  },
  np: {
    "nav.home": "गृहपृष्ठ",
    "nav.darshan": "दैनिक दर्शन",
    "nav.events": "कार्यक्रमहरू",
    "nav.donate": "सेवा तथा दान",
    "hero.title": "इस्कन महेन्द्रनगरमा हार्दिक स्वागत छ",
    "darshan.heading": "आजको मन्दिर दर्शन",
    "darshan.archive": "दर्शन संग्रह हेर्नुहोस्",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;
