import Link from "next/link";
import { Sparkles, Calendar, Utensils, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const quickServices = [
  {
    title: "Daily Shringar Darshan",
    description: "View high-resolution morning darshan photos of Sri Sri Radha Krishna updated daily.",
    href: "/darshan",
    icon: Sparkles,
    cta: "View Gallery",
  },
  {
    title: "Sunday Love Feast & Youth",
    description: "Join weekly kirtan, Bhagavad Gita sessions, and ISKCON Youth Forum (IYF) meetups.",
    href: "/programs",
    icon: BookOpen,
    cta: "Explore Programs",
  },
  {
    title: "Annadaan & Prasadam Seva",
    description: "Sponsor sanctified prasadam distribution or book Sunday feast seva for special occasions.",
    href: "/seva",
    icon: Utensils,
    cta: "Book Seva",
  },
  {
    title: "Upcoming Festivals",
    description: "Register as a participant or volunteer for Ekadashi, Janmashtami, and Rath Yatra.",
    href: "/events",
    icon: Calendar,
    cta: "See Calendar",
  },
];

export function QuickServicesGrid() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-serif text-xl font-bold text-[#2C221E]">
          Connect &amp; Serve at ISKCON Mahendranagar
        </h2>
        <p className="text-sm text-muted-foreground">
          Explore spiritual programs, community festivals, and ways to contribute.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickServices.map((service) => (
          <div
            key={service.title}
            className="flex flex-col justify-between rounded-xl border border-[#E2D6C3] bg-white p-5 transition-colors hover:border-[#E06D1B]/50"
          >
            <div className="space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F4EFE6] text-[#E06D1B]">
                <service.icon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#2C221E]">{service.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>

            <div className="pt-4">
              <Button
                render={<Link href={service.href} />}
                variant="link"
                className="h-auto p-0 text-xs font-semibold text-[#E06D1B]"
              >
                {service.cta}
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}