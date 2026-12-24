"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  UploadCloud,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { createEvent } from "@/lib/events";

const eventSchema = z.object({
  title: z.string().min(3, "Enter an event title"),
  titleNp: z.string().optional(),
  category: z.enum(["FESTIVAL", "KIRTAN", "YOUTH", "SATSANG", "OTHER"]),
  eventDate: z.string().min(1, "Select an event date"),
  startTime: z.string().optional(),
  venue: z.string().min(2, "Enter venue"),
  description: z.string().min(5, "Enter event description"),
  descriptionNp: z.string().optional(),
  isFeatured: z.boolean().optional(),
});

type EventFormValues = z.infer<typeof eventSchema>;

interface EventFormProps {
  onCreated?: () => void | Promise<void>;
}

export function EventForm({ onCreated }: EventFormProps) {
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: "",
      titleNp: "",
      category: "FESTIVAL",
      eventDate: "",
      startTime: "04:30 PM",
      venue: "ISKCON Mahendranagar Temple Hall",
      description: "",
      descriptionNp: "",
      isFeatured: false,
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setServerError(null);
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setServerError("Please select a valid image file (JPG, PNG, WebP).");
      return;
    }

    setBannerFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const clearBanner = () => {
    setBannerFile(null);
    setPreviewUrl(null);
  };

  const onSubmit = async (values: EventFormValues) => {
    setServerError(null);
    setSuccessMsg(null);

    try {
      const formData = new FormData();
      formData.append("title", values.title);
      if (values.titleNp) formData.append("titleNp", values.titleNp);
      formData.append("category", values.category);
      formData.append("eventDate", new Date(values.eventDate).toISOString());
      if (values.startTime) formData.append("startTime", values.startTime);
      formData.append("venue", values.venue);
      formData.append("description", values.description);
      if (values.descriptionNp) {
        formData.append("descriptionNp", values.descriptionNp);
      }
      formData.append("isFeatured", String(Boolean(values.isFeatured)));
      if (bannerFile) formData.append("banner", bannerFile);

      await createEvent(formData);

      setSuccessMsg("Event published successfully!");
      clearBanner();
      reset();
      await onCreated?.();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Failed to create event"
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-[#E2D6C3] bg-white p-6 shadow-xs"
    >
      <div>
        <h2 className="font-serif text-lg font-bold text-[#2C221E]">
          Add Festival / Event
        </h2>
        <p className="text-xs text-muted-foreground">
          Publish upcoming festivals, kirtans, or youth programs.
        </p>
      </div>

      {/* Optional Banner Upload */}
      <div>
        <label className="mb-1 block text-xs font-medium text-[#2C221E]">
          Event Banner (Optional)
        </label>
        {previewUrl ? (
          <div className="relative overflow-hidden rounded-xl border border-[#E2D6C3]">
            <img
              src={previewUrl}
              alt="Banner preview"
              className="aspect-[16/9] w-full object-cover"
            />
            <button
              type="button"
              onClick={clearBanner}
              className="absolute right-2 top-2 rounded-full bg-white/90 p-1 text-[#2C221E] shadow hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#E2D6C3] bg-[#FAF7F2] p-5 text-center transition hover:border-[#E06D1B]">
            <UploadCloud className="mb-1.5 h-7 w-7 text-[#E06D1B]" />
            <span className="text-xs font-semibold text-[#2C221E]">
              Click to upload poster image
            </span>
            <span className="mt-0.5 text-[11px] text-muted-foreground">
              JPG, PNG, or WebP (max 5MB)
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        )}
      </div>

      {/* Titles */}
      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            Title (English) *
          </label>
          <input
            type="text"
            {...register("title")}
            placeholder="e.g. Sri Krishna Janmashtami 2026"
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-destructive">
              {errors.title.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            Title (Nepali - Optional)
          </label>
          <input
            type="text"
            {...register("titleNp")}
            placeholder="e.g. श्रीकृष्ण जन्माष्टमी उत्सव"
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
        </div>
      </div>

      {/* Category & Date */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            Category *
          </label>
          <select
            {...register("category")}
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          >
            <option value="FESTIVAL">Festival</option>
            <option value="KIRTAN">Kirtan</option>
            <option value="YOUTH">Youth Program</option>
            <option value="SATSANG">Satsang</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            Event Date *
          </label>
          <input
            type="date"
            {...register("eventDate")}
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
          {errors.eventDate && (
            <p className="mt-1 text-xs text-destructive">
              {errors.eventDate.message}
            </p>
          )}
        </div>
      </div>

      {/* Start Time & Venue */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            Start Time
          </label>
          <input
            type="text"
            {...register("startTime")}
            placeholder="e.g. 04:30 PM"
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#2C221E]">
            Venue *
          </label>
          <input
            type="text"
            {...register("venue")}
            className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
          />
          {errors.venue && (
            <p className="mt-1 text-xs text-destructive">
              {errors.venue.message}
            </p>
          )}
        </div>
      </div>

      {/* Descriptions */}
      <div>
        <label className="mb-1 block text-xs font-medium text-[#2C221E]">
          Description (English) *
        </label>
        <textarea
          rows={3}
          {...register("description")}
          placeholder="Program schedule, kirtan details, and prasadam info..."
          className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
        />
        {errors.description && (
          <p className="mt-1 text-xs text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#2C221E]">
          Description (Nepali - Optional)
        </label>
        <textarea
          rows={2}
          {...register("descriptionNp")}
          placeholder="कार्यक्रमको विवरण र प्रसाद जानकारी..."
          className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
        />
      </div>

      {/* Featured Toggle */}
      <label className="flex items-center gap-2 text-xs font-medium text-[#2C221E]">
        <input
          type="checkbox"
          {...register("isFeatured")}
          className="h-4 w-4 rounded border-[#E2D6C3] accent-[#E06D1B]"
        />
        Highlight as Featured Event
      </label>

      {serverError && (
        <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {successMsg && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#E06D1B] text-white hover:bg-[#c95e14]"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Publishing Event...
          </>
        ) : (
          "Publish Event"
        )}
      </Button>
    </form>
  );
}
