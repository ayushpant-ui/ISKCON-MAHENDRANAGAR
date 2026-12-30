import {
  Home,
  Sparkles,
  Calendar,
  BookOpen,
  Utensils,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

export const sidebarNavGroups = [
  {
    label: "Temple & Darshan",
    items: [
      { title: "Home", href: "/", icon: Home },
      { title: "Daily Darshan", href: "/darshan", icon: Sparkles, badge: "Live" },
      { title: "Aarti & Timings", href: "/timings", icon: Calendar },
    ],
  },
  {
    label: "Community & Seva",
    items: [
      { title: "Festivals & Events", href: "/events", icon: Calendar },
      { title: "Youth & Gita Classes", href: "/programs", icon: BookOpen },
      { title: "Prasadam & Annadaan", href: "/seva", icon: Utensils },
      {title: "Volunteer",href: "/volunteer",icon: Users,},
      { title: "Donate / Seva", href: "/donate", icon: HeartHandshake },
    ],
  },
  {
    label: "Information",
    items: [
      { title: "About & Location", href: "/about", icon: MapPin },
      // future links (e.g., Gallery, Audio Kirtans, Volunteer) right here
    ],
  },
];

export const adminNavGroup = {
  label: "Temple Admin",
  items: [
    { title: "Manage Darshan & Events", href: "/admin", icon: ShieldCheck },
  ],
};