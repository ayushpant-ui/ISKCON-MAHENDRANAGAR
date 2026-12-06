import { BookOpen, Sparkles, Users, Heart } from "lucide-react";

const corePillars = [
  {
    title: "Bhagavad Gita Wisdom",
    description:
      "Systematic study of Srila Prabhupada's Bhagavad-gita As It Is and Srimad-Bhagavatam for clarity and purposeful living.",
    icon: BookOpen,
  },
  {
    title: "Congregational Kirtan",
    description:
      "Joyful chanting of the Hare Krishna Maha-mantra accompanied by traditional mridanga and kartals.",
    icon: Sparkles,
  },
  {
    title: "Youth & Student Outreach",
    description:
      "Empowering students across Mahendranagar and Kanchanpur with stress-free lifestyle habits, leadership, and values.",
    icon: Users,
  },
  {
    title: "Prasadam & Compassion",
    description:
      "Distributing sanctified vegetarian food (Maha-prasadam) to foster community harmony and spiritual well-being.",
    icon: Heart,
  },
];

export function AboutMissionSection() {
  return (
    <section className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Narrative Story */}
        <div className="space-y-4 rounded-2xl border border-[#E2D6C3] bg-white p-6 shadow-xs lg:col-span-7">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#E06D1B]">
            Our Spiritual Heritage
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#2C221E]">
            About ISKCON Mahendranagar
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            The International Society for Krishna Consciousness (ISKCON), founded in 1966 by{" "}
            <span className="font-semibold text-[#2C221E]">
              His Divine Grace A.C. Bhaktivedanta Swami Prabhupada
            </span>
            , belongs to the Brahma-Madhva-Gaudiya Vaishnava sampradaya.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Located in Bhimdatta, Mahendranagar (Kanchanpur), our center serves as a welcoming
            spiritual sanctuary for families, students, and seekers across Sudurpashchim Province.
            Through daily Aarti, Sunday Love Feasts, Bhagavad Gita study circles, and festival
            celebrations, we strive to share timeless Vedic culture in a warm, accessible way.
          </p>
        </div>

        {/* Right: Srila Prabhupada Quote Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E2D6C3] bg-[#F4EFE6] p-6 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E06D1B]/15 font-serif text-xl font-bold text-[#E06D1B]">
              ॐ
            </div>
            <blockquote className="font-serif text-base italic leading-relaxed text-[#2C221E]">
              &ldquo;Simple living and high thinking is the solution to all the problems of
              modern life. Chant Hare Krishna and be happy.&rdquo;
            </blockquote>
          </div>

          <div className="mt-4 border-t border-[#E2D6C3] pt-3">
            <p className="text-xs font-bold text-[#2C221E]">
              His Divine Grace A.C. Bhaktivedanta Swami Prabhupada
            </p>
            <p className="text-[11px] text-muted-foreground">Founder-Acharya of ISKCON</p>
          </div>
        </div>
      </div>

      {/* Four Pillars Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {corePillars.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-xl border border-[#E2D6C3] bg-white p-5 space-y-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4EFE6] text-[#E06D1B]">
              <pillar.icon className="h-4 w-4" />
            </div>
            <h3 className="font-serif text-base font-bold text-[#2C221E]">{pillar.title}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">{pillar.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}