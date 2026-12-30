export type DayKey =
  | "sunday"
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday";

export interface AartiSlot {
  id: string;
  time: string;
  nameEn: string;
  nameNp: string;
  descEn: string;
  descNp: string;
  type: "aarti" | "darshan" | "class" | "special";
}

export interface DaySchedule {
  key: DayKey;
  labelEn: string;
  labelNp: string;
  shortEn: string;
  shortNp: string;
  noteEn?: string;
  noteNp?: string;
  slots: AartiSlot[];
}

const DAILY_BASE_SLOTS: AartiSlot[] = [
  {
    id: "mangal",
    time: "04:30 AM",
    nameEn: "Mangal Aarti",
    nameNp: "मंगल आरती",
    descEn: "Early morning auspicious offering and Tulasi Puja.",
    descNp: "बिहानको मंगलमय आरती र तुलसी पूजा।",
    type: "aarti",
  },
  {
    id: "japa",
    time: "05:15 AM",
    nameEn: "Japa Meditation",
    nameNp: "जप ध्यान",
    descEn: "Congregational chanting of the Hare Krishna Mahamantra.",
    descNp: "हरे कृष्ण महामन्त्रको सामूहिक जप।",
    type: "class",
  },
  {
    id: "darshan",
    time: "07:15 AM",
    nameEn: "Shringar Darshan & Guru Puja",
    nameNp: "श्रृंगार दर्शन र गुरु पूजा",
    descEn: "Deity greeting after morning dressing followed by Guru Puja.",
    descNp: "बिहानको श्रृंगार दर्शन र श्रील प्रभुपाद गुरु पूजा।",
    type: "darshan",
  },
  {
    id: "bhagavatam",
    time: "08:00 AM",
    nameEn: "Srimad Bhagavatam Class",
    nameNp: "श्रीमद्भागवतम् कक्षा",
    descEn: "Daily philosophical discourse on Srimad Bhagavatam.",
    descNp: "श्रीमद्भागवतम् माथिको दैनिक प्रवचन।",
    type: "class",
  },
  {
    id: "rajbhog",
    time: "12:30 PM",
    nameEn: "Raj Bhog Aarti",
    nameNp: "राजभोग आरती",
    descEn: "Midday offering; temple doors close for deity rest at 01:00 PM.",
    descNp: "दिउँसोको राजभोग आरती; ०१:०० बजे दर्शन बन्द हुन्छ।",
    type: "aarti",
  },
  {
    id: "utthapan",
    time: "04:00 PM",
    nameEn: "Utthapan & Afternoon Darshan",
    nameNp: "उत्थापन र अपराह्न दर्शन",
    descEn: "Temple reopens for evening darshan.",
    descNp: "साँझको दर्शनका लागि मन्दिर पुनः खुल्छ।",
    type: "darshan",
  },
  {
    id: "sandhya",
    time: "06:30 PM",
    nameEn: "Sandhya (Gaura) Aarti",
    nameNp: "सन्ध्या (गौर) आरती",
    descEn: "Joyful evening kirtan and lamp offering to Sri Sri Radha Krishna.",
    descNp: "साँझको भव्य कीर्तन र दीप आरती।",
    type: "aarti",
  },
  {
    id: "shayan",
    time: "08:15 PM",
    nameEn: "Shayan Aarti",
    nameNp: "शयन आरती",
    descEn: "Final evening aarti before deities take rest.",
    descNp: "रात्रिकालीन विश्राम अघिको अन्तिम आरती।",
    type: "aarti",
  },
];

export const WEEKLY_TIMINGS: DaySchedule[] = [
  {
    key: "sunday",
    labelEn: "Sunday",
    labelNp: "आइतबार",
    shortEn: "Sun",
    shortNp: "आइत",
    noteEn: "Special Sunday Love Feast program with kirtan, Bhagavad Gita class, and free Maha Prasadam.",
    noteNp: "विशेष आइतबारे लव फिस्ट कार्यक्रम: कीर्तन, भगवद्गीता कक्षा र महाप्रसाद वितरण।",
    slots: [
      ...DAILY_BASE_SLOTS.slice(0, 6),
      {
        id: "sun-feast",
        time: "05:00 PM",
        nameEn: "Sunday Love Feast & Gita Class",
        nameNp: "आइतबारे लव फिस्ट र गीता कक्षा",
        descEn: "Ecstatic kirtan, youth-friendly lecture, and free prasadam dinner.",
        descNp: "भजन-कीर्तन, प्रवचन र निःशुल्क महाप्रसाद।",
        type: "special",
      },
      ...DAILY_BASE_SLOTS.slice(6),
    ],
  },
  {
    key: "monday",
    labelEn: "Monday",
    labelNp: "सोमबार",
    shortEn: "Mon",
    shortNp: "सोम",
    slots: DAILY_BASE_SLOTS,
  },
  {
    key: "tuesday",
    labelEn: "Tuesday",
    labelNp: "मंगलबार",
    shortEn: "Tue",
    shortNp: "मंगल",
    slots: DAILY_BASE_SLOTS,
  },
  {
    key: "wednesday",
    labelEn: "Wednesday",
    labelNp: "बुधबार",
    shortEn: "Wed",
    shortNp: "बुध",
    noteEn: "Evening Bhagavad Gita study circle after Sandhya Aarti.",
    noteNp: "सन्ध्या आरती पछि साप्ताहिक भगवद्गीता अध्ययन सत्र।",
    slots: [
      ...DAILY_BASE_SLOTS.slice(0, 7),
      {
        id: "wed-gita",
        time: "07:15 PM",
        nameEn: "Bhagavad Gita Study Circle",
        nameNp: "भगवद्गीता अध्ययन सत्र",
        descEn: "Interactive Q&A and verse-by-verse discussion.",
        descNp: "श्लोकगत छलफल र प्रश्नोत्तर कार्यक्रम।",
        type: "class",
      },
      DAILY_BASE_SLOTS[7],
    ],
  },
  {
    key: "thursday",
    labelEn: "Thursday",
    labelNp: "बिहिबार",
    shortEn: "Thu",
    shortNp: "बिहि",
    slots: DAILY_BASE_SLOTS,
  },
  {
    key: "friday",
    labelEn: "Friday",
    labelNp: "शुक्रबार",
    shortEn: "Fri",
    shortNp: "शुक्र",
    noteEn: "Special Youth Harinam Kirtan session in the evening.",
    noteNp: "साँझ युवाहरूको लागि विशेष हरिनाम कीर्तन सत्र।",
    slots: [
      ...DAILY_BASE_SLOTS.slice(0, 6),
      {
        id: "fri-youth",
        time: "05:30 PM",
        nameEn: "Youth Kirtan & Discussion",
        nameNp: "युवा कीर्तन र सत्संग",
        descEn: "Student & youth gathering with mantra meditation.",
        descNp: "विद्यार्थी र युवाहरूका लागि विशेष कीर्तन र संवाद।",
        type: "special",
      },
      ...DAILY_BASE_SLOTS.slice(6),
    ],
  },
  {
    key: "saturday",
    labelEn: "Saturday",
    labelNp: "शनिबार",
    shortEn: "Sat",
    shortNp: "शनि",
    noteEn: "Evening Harinam Sankirtan & Maha Mantra chanting.",
    noteNp: "शनिबार विशेष हरिनाम संकीर्तन र महामन्त्र जप।",
    slots: [
      ...DAILY_BASE_SLOTS.slice(0, 6),
      {
        id: "sat-sankirtan",
        time: "05:00 PM",
        nameEn: "Community Harinam Sankirtan",
        nameNp: "सामूहिक हरिनाम संकीर्तन",
        descEn: "Open congregational kirtan for families and devotees.",
        descNp: "परिवार र भक्तजनहरूका लागि खुला सामूहिक कीर्तन।",
        type: "special",
      },
      ...DAILY_BASE_SLOTS.slice(6),
    ],
  },
];
