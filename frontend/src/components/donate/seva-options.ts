export interface SevaOption {
  id: string;
  titleEn: string;
  titleNp: string;
  descEn: string;
  descNp: string;
  suggestedAmount: number;
}

export const SEVA_OPTIONS: SevaOption[] = [
  {
    id: "annadaan",
    titleEn: "Prasadam / Annadaan Seva",
    titleNp: "प्रसाद / अन्नदान सेवा",
    descEn: "Sponsor sacred meals distributed to devotees and guests.",
    descNp: "भक्तजन र अतिथिहरूको लागि महाप्रसाद वितरणमा सहयोग गर्नुहोस्।",
    suggestedAmount: 1100,
  },
  {
    id: "gau-seva",
    titleEn: "Gau Seva",
    titleNp: "गौ सेवा",
    descEn: "Support daily fodder and care for temple cows.",
    descNp: "गौशालाका गाईहरूको दैनिक आहार र सेवाका लागि।",
    suggestedAmount: 501,
  },
  {
    id: "festival-seva",
    titleEn: "Festival & Decoration Seva",
    titleNp: "पर्व तथा श्रृंगार सेवा",
    descEn: "Flowers, garlands, and arrangements for temple festivals.",
    descNp: "मन्दिरका पर्व उत्सव, पुष्प र श्रृंगार व्यवस्थापनका लागि।",
    suggestedAmount: 2100,
  },
  {
    id: "general-donation",
    titleEn: "General Temple Donation",
    titleNp: "साधारण मन्दिर दान",
    descEn: "Support daily aarti, maintenance, and preaching programs.",
    descNp: "दैनिक आरती, मन्दिर व्यवस्थापन र प्रचार कार्यक्रमका लागि।",
    suggestedAmount: 500,
  },
];
