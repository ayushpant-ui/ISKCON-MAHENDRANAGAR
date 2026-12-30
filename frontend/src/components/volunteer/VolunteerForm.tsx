"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { registerVolunteer } from "@/lib/volunteers";
import { VolunteerSevaArea } from "@/types/volunteer";

const volunteerSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  phone: z
    .string()
    .regex(/^(98|97)\d{8}$/, "Enter a valid 10-digit Nepali mobile number"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  age: z.coerce.number().min(12, "Minimum age is 12").max(100).optional(),
  address: z.string().min(2, "Enter your address or area").optional().or(z.literal("")),
  sevaArea: z.enum([
    "PRASADAM",
    "DEITY_SEVA",
    "KIRTAN_MUSIC",
    "MEDIA_TECH",
    "YOUTH_OUTREACH",
    "EVENT_MANAGEMENT",
    "GENERAL",
  ]),
  availability: z.string().min(2, "Select when you are available"),
  experience: z.string().max(300).optional(),
});

type VolunteerFormValues = z.infer<typeof volunteerSchema>;

const SEVA_AREAS: { value: VolunteerSevaArea; en: string; np: string }[] = [
  { value: "PRASADAM", en: "Prasadam & Kitchen Seva", np: "प्रसाद तथा भान्सा सेवा" },
  { value: "EVENT_MANAGEMENT", en: "Festival & Event Management", np: "पर्व तथा कार्यक्रम व्यवस्थापन" },
  { value: "KIRTAN_MUSIC", en: "Kirtan & Instruments", np: "कीर्तन तथा वाद्यवादन" },
  { value: "MEDIA_TECH", en: "Media, Photo & IT", np: "मिडिया, फोटो र आईटी" },
  { value: "YOUTH_OUTREACH", en: "Youth Outreach (IYF)", np: "युवा प्रचार (IYF)" },
  { value: "DEITY_SEVA", en: "Deity / Flower Decoration", np: "पुष्प तथा श्रृंगार सेवा" },
  { value: "GENERAL", en: "General Temple Seva", np: "साधारण मन्दिर सेवा" },
];

export function VolunteerForm() {
  const { lang } = useLanguage();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerFormValues>({
    resolver: zodResolver(volunteerSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      address: "Mahendranagar",
      sevaArea: "PRASADAM",
      availability: "Sundays & Festivals",
      experience: "",
    },
  });

  const onSubmit = async (values: VolunteerFormValues) => {
    setServerError(null);
    try {
      await registerVolunteer({
        fullName: values.fullName,
        phone: values.phone,
        email: values.email || undefined,
        age: values.age || undefined,
        address: values.address || undefined,
        sevaArea: values.sevaArea,
        availability: values.availability,
        experience: values.experience || undefined,
      });
      setSubmitted(true);
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Failed to submit registration."
      );
    }
  };

  if (submitted) {
    return (
      <div className="space-y-4 rounded-2xl border border-[#E2D6C3] bg-white p-8 text-center shadow-xs">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h2 className="font-serif text-2xl font-bold text-[#2C221E]">
          {lang === "np" ? "हरे कृष्ण! धन्यवाद!" : "Hare Krishna! Thank You"}
        </h2>
        <p className="text-sm text-[#6E5D54]">
          {lang === "np"
            ? "तपाईंको स्वयंसेवक दर्ता प्राप्त भयो। मन्दिर टोलीले छिट्टै सम्पर्क गर्नेछ।"
            : "Your volunteer registration has been received. Our temple coordinator will contact you soon."}
        </p>
        <Button
          type="button"
          onClick={() => setSubmitted(false)}
          className="bg-[#E06D1B] text-white hover:bg-[#c95e14]"
        >
          {lang === "np" ? "अर्को दर्ता गर्नुहोस्" : "Register Another Volunteer"}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-2xl border border-[#E2D6C3] bg-white p-6 shadow-xs"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            {lang === "np" ? "पूरा नाम *" : "Full Name *"}
          </label>
          <input
            type="text"
            {...register("fullName")}
            placeholder="e.g. Hari Bahadur Thapa"
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-destructive">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            {lang === "np" ? "फोन नम्बर (WhatsApp) *" : "Phone Number (WhatsApp) *"}
          </label>
          <input
            type="tel"
            {...register("phone")}
            placeholder="98XXXXXXXX"
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            {lang === "np" ? "इमेल (ऐच्छिक)" : "Email (Optional)"}
          </label>
          <input
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            {lang === "np" ? "उमेर (ऐच्छिक)" : "Age (Optional)"}
          </label>
          <input
            type="number"
            {...register("age")}
            placeholder="e.g. 22"
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
          {errors.age && (
            <p className="mt-1 text-xs text-destructive">{errors.age.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            {lang === "np" ? "सेवाको क्षेत्र *" : "Preferred Seva Area *"}
          </label>
          <select
            {...register("sevaArea")}
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          >
            {SEVA_AREAS.map((area) => (
              <option key={area.value} value={area.value}>
                {lang === "np" ? area.np : area.en}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            {lang === "np" ? "उपलब्ध समय *" : "Availability *"}
          </label>
          <input
            type="text"
            {...register("availability")}
            placeholder="Sundays, Evenings, Festivals..."
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
          {errors.availability && (
            <p className="mt-1 text-xs text-destructive">
              {errors.availability.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#2C221E]">
          {lang === "np" ? "ठेगाना" : "Address / Area"}
        </label>
        <input
          type="text"
          {...register("address")}
          placeholder="Mahendranagar, Kanchanpur"
          className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#2C221E]">
          {lang === "np"
            ? "पहिलेको अनुभव वा सीप (ऐच्छिक)"
            : "Skills or Prior Seva Experience (Optional)"}
        </label>
        <textarea
          rows={3}
          {...register("experience")}
          placeholder="Cooking, photography, mridanga, crowd management..."
          className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
        />
      </div>

      {serverError && (
        <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-11 w-full bg-[#E06D1B] text-sm font-semibold text-white hover:bg-[#c95e14]"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {lang === "np" ? "पेश हुँदैछ..." : "Submitting..."}
          </>
        ) : (
          <>
            <HeartHandshake className="mr-2 h-4 w-4" />
            {lang === "np" ? "स्वयंसेवकको रूपमा दर्ता गर्नुहोस्" : "Submit Volunteer Registration"}
          </>
        )}
      </Button>
    </form>
  );
}
