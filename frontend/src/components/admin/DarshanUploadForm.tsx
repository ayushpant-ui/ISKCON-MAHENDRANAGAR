"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { UploadCloud, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadDarshan } from "@/lib/darshan";

const darshanSchema = z.object({
  title: z.string().min(3, "Enter a darshan title (e.g. Mangala Shringar Darshan)"),
  caption: z.string().max(250, "Caption must be under 250 characters").optional(),
});

type DarshanFormValues = z.infer<typeof darshanSchema>;

interface DarshanUploadFormProps {
  onUploaded?: () => void | Promise<void>;
}

export function DarshanUploadForm({ onUploaded }: DarshanUploadFormProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DarshanFormValues>({
    resolver: zodResolver(darshanSchema),
    defaultValues: {
      title: "Sri Sri Radha Krishna Shringar Darshan",
      caption: "",
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError(null);
    setServerError(null);
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFileError("Please select a valid image file (JPG, PNG, WebP)");
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const onSubmit = async (values: DarshanFormValues) => {
    if (!selectedFile) {
      setFileError("Please select today's darshan photo");
      return;
    }

    setSuccessMsg(null);
    setServerError(null);

    try {
      await uploadDarshan({
        image: selectedFile,
        title: values.title,
        caption: values.caption,
      });

      setSuccessMsg("Daily Darshan published to Cloudinary!");
      setSelectedFile(null);
      setPreviewUrl(null);
      reset();
      await onUploaded?.();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Failed to upload darshan photo"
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
          Upload Today&apos;s Shringar Darshan
        </h2>
        <p className="text-xs text-muted-foreground">
          Publishes immediately to the homepage and Daily Darshan gallery.
        </p>
      </div>

      {/* Image Picker */}
      <div>
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#E2D6C3] bg-[#FAF7F2] p-5 text-center transition hover:border-[#E06D1B]">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Preview"
              className="max-h-52 rounded-lg object-contain"
            />
          ) : (
            <>
              <UploadCloud className="mb-2 h-8 w-8 text-[#E06D1B]" />
              <span className="text-xs font-semibold text-[#2C221E]">
                Click to select deity darshan image
              </span>
              <span className="mt-0.5 text-[11px] text-muted-foreground">
                JPG, PNG or WebP (max 5MB)
              </span>
            </>
          )}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
        {fileError && <p className="mt-1 text-xs text-destructive">{fileError}</p>}
      </div>

      {/* Title */}
      <div>
        <label className="mb-1 block text-xs font-medium text-[#2C221E]">
          Darshan Title
        </label>
        <input
          type="text"
          {...register("title")}
          className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
        />
        {errors.title && (
          <p className="mt-1 text-xs text-destructive">{errors.title.message}</p>
        )}
      </div>

      {/* Optional Caption */}
      <div>
        <label className="mb-1 block text-xs font-medium text-[#2C221E]">
          Festival / Tithi Note (Optional)
        </label>
        <textarea
          rows={2}
          {...register("caption")}
          placeholder="e.g. Ekadashi special floral outfit..."
          className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
        />
        {errors.caption && (
          <p className="mt-1 text-xs text-destructive">{errors.caption.message}</p>
        )}
      </div>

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
            Uploading Darshan...
          </>
        ) : (
          "Publish Daily Darshan"
        )}
      </Button>
    </form>
  );
}
