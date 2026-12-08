import { HeroBanner } from "@/components/home/HeroBanner";
import { HeroSlider } from "@/components/home/HeroSlider";
import { DailyDarshanCard } from "@/components/home/DailyDarshanCard";
import { AartiScheduleCard } from "@/components/home/AartiScheduleCard";
import { QuickServicesGrid } from "@/components/home/QuickServicesGrid";
import { LocationStrip } from "@/components/home/LocationStrip";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <HeroSlider />
      <HeroBanner />

      <section className="grid gap-6 lg:grid-cols-12">
        <DailyDarshanCard />
        <AartiScheduleCard />
      </section>

      <QuickServicesGrid />

      <LocationStrip />
    </div>
  );
}