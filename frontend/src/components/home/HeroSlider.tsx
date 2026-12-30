"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  id: number;
  image: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: "/images/HareKrishna1.jpeg",
    badge: "HOME OF LOVE AND DEVOTION",
    titlePrefix: "Welcome to",
    titleHighlight: "ISKCON Mahendranagar",
    description:
      "A spiritual home for devotion, wisdom, community, and service. Join us for kirtan, prasadam, spiritual classes, festivals, and meaningful seva that uplifts the soul and serves society.",
    primaryCta: { label: "Explore Programs", href: "/programs" },
    secondaryCta: { label: "Support Temple Seva", href: "/donate" },
  },
  {
    id: 2,
    image: "/images/HareKrishna2.jpeg",
    badge: "DAILY DARSHAN & KIRTAN",
    titlePrefix: "Experience",
    titleHighlight: "Sri Sri Radha Krishna",
    description:
      "Begin your morning with Mangala Aarti, fresh Shringar Darshan, and enlightening discourses from Srimad-Bhagavatam and Bhagavad-gita As It Is.",
    primaryCta: { label: "Today's Darshan", href: "/darshan" },
    secondaryCta: { label: "Aarti Timings", href: "/timings" },
  },
  {
    id: 3,
    image: "/images/HareKrishna3.jpeg",
    badge: "SUNDAY LOVE FEAST & YOUTH",
    titlePrefix: "Chant, Dance &",
    titleHighlight: "Honor Prasadam",
    description:
      "Every Sunday at Bhimdatta, Mahendranagar—experience ecstatic congregational kirtan, youth value sessions, and free sanctified Maha-prasadam for all.",
    primaryCta: { label: "Book Annadaan Seva", href: "/seva" },
    secondaryCta: { label: "Visit Temple", href: "/about" },
  },
];

// Directional background slide + crossfade variants
const bgVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "6%" : "-6%",
    opacity: 0,
    scale: 1.08,
  }),
  center: {
    x: "0%",
    opacity: 1,
    scale: 1,
    transition: {
      x: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
      opacity: { duration: 0.6 },
      scale: { duration: 6, ease: "linear" as const }, // Slow Ken Burns zoom while active
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-4%" : "4%",
    opacity: 0,
    transition: {
      x: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      opacity: { duration: 0.45 },
    },
  }),
};

// Staggered text container & item variants
const contentContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.25 },
  },
};

const contentItemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function HeroSlider() {
  const [[currentIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const paginate = useCallback((newDirection: number) => {
    setSlide(([prevIndex]) => {
      const nextIndex = (prevIndex + newDirection + HERO_SLIDES.length) % HERO_SLIDES.length;
      return [nextIndex, newDirection];
    });
  }, []);

  const goToSlide = (targetIndex: number) => {
    const dir = targetIndex > currentIndex ? 1 : -1;
    setSlide([targetIndex, dir]);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [isPaused, paginate]);

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="group relative h-[440px] w-full overflow-hidden rounded-2xl border border-[#E2D6C3] bg-[#1E1613] shadow-sm sm:h-[490px] lg:h-[530px]"
    >
      {/* Animated Background Layer */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={activeSlide.id}
          custom={direction}
          variants={bgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          {/* Fallback Temple Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2C221E] via-[#3B261D] to-[#1B3B48]" />

          <img
            src={activeSlide.image}
            alt={`${activeSlide.titlePrefix} ${activeSlide.titleHighlight}`}
            className="relative h-full w-full object-cover object-center"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          {/* Readability Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Staggered Animated Foreground Content */}
      <div className="relative z-10 flex h-full flex-col justify-center px-12 sm:px-16 md:px-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            variants={contentContainerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="max-w-2xl space-y-4"
          >
            {/* Uppercase Pill Badge */}
            <motion.div variants={contentItemVariants}>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-black/45 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-amber-100/90 backdrop-blur-xs">
                {activeSlide.badge}
              </span>
            </motion.div>

            {/* Two-Line Headline */}
            <motion.h1
              variants={contentItemVariants}
              className="font-sans text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]"
            >
              <span className="block">{activeSlide.titlePrefix}</span>
              <span className="block text-primary-light">{activeSlide.titleHighlight}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={contentItemVariants}
              className="max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm md:text-base"
            >
              {activeSlide.description}
            </motion.p>

            {/* Dual CTA Buttons with Tactile Hover/Tap Motion */}
            <motion.div
              variants={contentItemVariants}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  render={<Link href={activeSlide.primaryCta.href} />}
                  nativeButton={false}
                  className="h-10 rounded-lg bg-primary px-5 text-xs font-semibold text-white shadow-md hover:bg-primary/90 sm:h-11 sm:text-sm"
                >
                  {activeSlide.primaryCta.label}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  render={<Link href={activeSlide.secondaryCta.href} />}
                  nativeButton={false}
                  variant="secondary"
                  className="h-10 rounded-lg bg-white px-5 text-xs font-semibold text-[#2C221E] shadow-md hover:bg-amber-50 sm:h-11 sm:text-sm"
                >
                  {activeSlide.secondaryCta.label}
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Left Circular Glass Arrow Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => paginate(-1)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-xs transition-colors hover:bg-black/60 sm:left-4 sm:h-10 sm:w-10"
      >
        <ChevronLeft className="h-5 w-5" />
      </motion.button>

      {/* Right Circular Glass Arrow Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => paginate(1)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-xs transition-colors hover:bg-black/60 sm:right-4 sm:h-10 sm:w-10"
      >
        <ChevronRight className="h-5 w-5" />
      </motion.button>

      {/* Animated Layout-Shared Pill Indicators */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className="relative flex h-3 items-center justify-center px-0.5"
            >
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className={cn(
                  "block h-2 rounded-full",
                  isActive
                    ? "w-7 bg-primary-light"
                    : "w-2 bg-white/50 hover:bg-white/80"
                )}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}