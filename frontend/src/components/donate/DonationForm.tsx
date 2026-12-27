"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  HeartHandshake,
  QrCode,
  Smartphone,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SevaOption } from "./SevaCategories";
import { cn } from "@/lib/utils";
import { initiateEsewa, EsewaInitiateResponse } from "@/lib/esewa";
import { EsewaFormSubmitter } from "./EsewaFormSubmitter";

const PRESET_AMOUNTS = [501, 1100, 2100, 5100, 11000];

const donationSchema = z.object({
  amount: z
    .number({ error: "Please enter a valid amount" })
    .min(50, "Minimum seva offering is NPR 50"),
  donorName: z.string().min(2, "Please enter your full name"),
  phone: z
    .string()
    .regex(
      /^(98|97)\d{8}$/,
      "Enter a valid 10-digit Nepali mobile number (98/97XXXXXXXX)"
    ),
  email: z
    .string()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  gotraOrNote: z.string().max(150, "Keep note under 150 characters").optional(),
  paymentMethod: z.enum(["esewa", "khalti", "fonepay_qr"]),
});

type DonationFormValues = z.infer<typeof donationSchema>;

interface DonationFormProps {
  selectedSeva: SevaOption;
}

export function DonationForm({ selectedSeva }: DonationFormProps) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [esewaData, setEsewaData] = useState<EsewaInitiateResponse | null>(
    null
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<DonationFormValues>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      amount: selectedSeva.suggestedAmount,
      donorName: "",
      phone: "",
      email: "",
      gotraOrNote: "",
      paymentMethod: "esewa",
    },
  });

  // Sync suggested amount whenever user switches Seva category cards
  useEffect(() => {
    setValue("amount", selectedSeva.suggestedAmount, { shouldValidate: true });
  }, [selectedSeva, setValue]);

  const currentAmount = watch("amount");
  const currentPaymentMethod = watch("paymentMethod");

  const onSubmit = async (values: DonationFormValues) => {
    setStatusMessage(null);
    setErrorMessage(null);

    const payload = {
      sevaId: selectedSeva.id,
      sevaTitle: selectedSeva.title,
      amount: Number(values.amount),
      donorName: values.donorName,
      phone: values.phone,
      email: values.email || undefined,
      gotraOrNote: values.gotraOrNote || undefined,
    };

    try {
      if (values.paymentMethod === "esewa") {
        const res = await initiateEsewa(payload);
        setEsewaData(res); // Triggers hidden POST form auto-submit to eSewa
        return;
      }

      if (values.paymentMethod === "khalti") {
        setStatusMessage(
          "Khalti integration is coming next. Please select eSewa for online payment right now."
        );
        return;
      }

      if (values.paymentMethod === "fonepay_qr") {
        setStatusMessage(
          "Please scan the temple QR code or use the bank details on the left, then contact the temple office with your receipt."
        );
        return;
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Could not initiate payment. Please try again."
      );
    }
  };

  const isRedirecting = Boolean(esewaData);

  return (
    <>
      <EsewaFormSubmitter data={esewaData} />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6 rounded-2xl border border-[#E2D6C3] bg-white p-5 shadow-xs md:p-6"
      >
        {/* Amount Selection */}
        <div className="space-y-3">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#2C221E]">
              2. Enter Offering Amount (NPR)
            </h2>
            <p className="text-xs text-muted-foreground">
              Selected Seva:{" "}
              <span className="font-semibold text-[#E06D1B]">
                {selectedSeva.title}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESET_AMOUNTS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() =>
                  setValue("amount", preset, { shouldValidate: true })
                }
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors",
                  currentAmount === preset
                    ? "border-[#E06D1B] bg-[#E06D1B] text-white"
                    : "border-[#E2D6C3] bg-[#FAF7F2] text-[#2C221E] hover:border-[#E06D1B]"
                )}
              >
                Rs. {preset.toLocaleString()}
              </button>
            ))}
          </div>

          <div>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-semibold text-muted-foreground">
                NPR
              </span>
              <input
                type="number"
                {...register("amount", { valueAsNumber: true })}
                placeholder="Enter custom amount"
                className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] py-2.5 pl-12 pr-4 text-sm font-semibold text-[#2C221E] focus:border-[#E06D1B] focus:outline-none focus:ring-2 focus:ring-[#E06D1B]/20"
              />
            </div>
            {errors.amount && (
              <p className="mt-1 text-xs text-destructive">
                {errors.amount.message}
              </p>
            )}
          </div>
        </div>

        {/* Donor Information */}
        <div className="space-y-3 border-t border-[#E2D6C3] pt-5">
          <h3 className="font-serif text-base font-bold text-[#2C221E]">
            3. Devotee Details (For Sankalpa &amp; Receipt)
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#2C221E]">
                Full Name <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                {...register("donorName")}
                placeholder="e.g. Hari Bahadur Thapa"
                className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
              />
              {errors.donorName && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.donorName.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#2C221E]">
                Phone Number (WhatsApp/Viber){" "}
                <span className="text-destructive">*</span>
              </label>
              <input
                type="tel"
                {...register("phone")}
                placeholder="98XXXXXXXX"
                className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#2C221E]">
                Email Address (Optional)
              </label>
              <input
                type="email"
                {...register("email")}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#2C221E]">
                Gotra / Prayer Intention (Optional)
              </label>
              <input
                type="text"
                {...register("gotraOrNote")}
                placeholder="Birthday, Anniversary, Family health..."
                className="w-full rounded-xl border border-[#E2D6C3] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2C221E] focus:border-[#E06D1B] focus:outline-none"
              />
              {errors.gotraOrNote && (
                <p className="mt-1 text-xs text-destructive">
                  {errors.gotraOrNote.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Payment Gateway Selector */}
        <div className="space-y-3 border-t border-[#E2D6C3] pt-5">
          <h3 className="font-serif text-base font-bold text-[#2C221E]">
            4. Select Payment Gateway
          </h3>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: "esewa" as const, label: "eSewa", icon: Smartphone },
              { id: "khalti" as const, label: "Khalti", icon: Smartphone },
              { id: "fonepay_qr" as const, label: "Fonepay QR", icon: QrCode },
            ].map((method) => {
              const Icon = method.icon;
              const active = currentPaymentMethod === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => {
                    setValue("paymentMethod", method.id, {
                      shouldValidate: true,
                    });
                    setStatusMessage(null);
                    setErrorMessage(null);
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1.5 rounded-xl border p-3 text-xs font-semibold transition-all",
                    active
                      ? "border-[#E06D1B] bg-[#F4EFE6] text-[#2C221E] ring-2 ring-[#E06D1B]/20"
                      : "border-[#E2D6C3] bg-white text-muted-foreground hover:border-[#E06D1B]/50"
                  )}
                >
                  <Icon
                    className={cn("h-4 w-4", active ? "text-[#E06D1B]" : "")}
                  />
                  <span>{method.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Error Banner */}
        {errorMessage && (
          <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Info Banner */}
        {statusMessage && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
            {statusMessage}
          </div>
        )}

        {/* Submit CTA */}
        <div className="space-y-2 pt-1">
          <Button
            type="submit"
            disabled={isSubmitting || isRedirecting}
            className="h-11 w-full bg-[#E06D1B] text-sm font-semibold text-white hover:bg-[#c95e14]"
          >
            {isSubmitting || isRedirecting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {isRedirecting
                  ? "Redirecting to eSewa..."
                  : "Preparing Gateway..."}
              </>
            ) : (
              <>
                <HeartHandshake className="mr-2 h-4 w-4" />
                Proceed to Offer NPR{" "}
                {Number.isFinite(currentAmount)
                  ? currentAmount.toLocaleString()
                  : 0}
              </>
            )}
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-[#E06D1B]" />
            100% of your offering goes directly toward ISKCON Mahendranagar
            temple seva.
          </p>
        </div>
      </form>
    </>
  );
}
