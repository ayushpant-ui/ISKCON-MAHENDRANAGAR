"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { verifyEsewa } from "@/lib/esewa";
import { DonationItem } from "@/types/donation";
import { useLanguage } from "@/context/LanguageContext";

function SuccessContent() {
  const searchParams = useSearchParams();
  const { lang } = useLanguage();
  const encodedData = searchParams.get("data");

  const [donation, setDonation] = useState<DonationItem | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const verifiedRef = useRef(false);

  useEffect(() => {
    if (!encodedData) {
      setError("Missing payment verification data from eSewa.");
      setIsLoading(false);
      return;
    }

    // Prevent React StrictMode double-calling verify in dev
    if (verifiedRef.current) return;
    verifiedRef.current = true;

    verifyEsewa(encodedData)
      .then((res) => setDonation(res))
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Payment verification failed."
        )
      )
      .finally(() => setIsLoading(false));
  }, [encodedData]);

  if (isLoading) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center rounded-2xl border border-[#E2D6C3] bg-white p-10 text-center">
        <Loader2 className="mb-3 h-8 w-8 animate-spin text-[#E06D1B]" />
        <p className="text-sm font-semibold text-[#2C221E]">
          {lang === "np"
            ? "भुक्तानी प्रमाणित हुँदैछ..."
            : "Verifying your offering with eSewa..."}
        </p>
      </div>
    );
  }

  if (error || !donation) {
    return (
      <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-destructive/30 bg-white p-8 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-destructive" />
        <h1 className="font-serif text-xl font-bold text-[#2C221E]">
          {lang === "np" ? "प्रमाणीकरण असफल भयो" : "Verification Failed"}
        </h1>
        <p className="text-xs text-[#6E5D54]">{error}</p>
        <Button
          render={<Link href="/donate" />}
          nativeButton={false}
          className="bg-[#E06D1B] text-white hover:bg-[#c95e14]"
        >
          {lang === "np" ? "फेरि प्रयास गर्नुहोस्" : "Return to Donate"}
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md space-y-5 rounded-2xl border border-[#E2D6C3] bg-white p-8 shadow-xs">
      <div className="text-center">
        <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
        <h1 className="mt-2 font-serif text-2xl font-bold text-[#2C221E]">
          {lang === "np" ? "हरे कृष्ण! धन्यवाद!" : "Hare Krishna! Thank You"}
        </h1>
        <p className="mt-1 text-xs text-[#6E5D54]">
          {lang === "np"
            ? "तपाईंको सेवा दान सफलतापूर्वक प्राप्त भयो।"
            : "Your Seva offering has been received and verified."}
        </p>
      </div>

      <dl className="space-y-2 rounded-xl bg-[#FAF7F2] p-4 text-xs">
        <div className="flex justify-between">
          <dt className="text-[#6E5D54]">Receipt No</dt>
          <dd className="font-mono font-semibold text-[#2C221E]">
            {donation.receiptNo}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#6E5D54]">Donor</dt>
          <dd className="font-semibold text-[#2C221E]">{donation.donorName}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#6E5D54]">Seva</dt>
          <dd className="text-[#2C221E]">{donation.sevaTitle}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#6E5D54]">Amount</dt>
          <dd className="font-bold text-emerald-700">
            {donation.currency} {donation.amount.toLocaleString("en-IN")}
          </dd>
        </div>
        {donation.transactionId && (
          <div className="flex justify-between">
            <dt className="text-[#6E5D54]">eSewa Ref ID</dt>
            <dd className="font-mono text-[#2C221E]">
              {donation.transactionId}
            </dd>
          </div>
        )}
      </dl>

      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => window.print()}
          className="flex-1 border-[#E2D6C3] text-xs"
        >
          {lang === "np" ? "रसिद प्रिन्ट गर्नुहोस्" : "Print Receipt"}
        </Button>
        <Button
          render={<Link href="/" />}
          nativeButton={false}
          className="flex-1 bg-[#E06D1B] text-xs text-white hover:bg-[#c95e14]"
        >
          {lang === "np" ? "गृहपृष्ठ" : "Back Home"}
        </Button>
      </div>
    </div>
  );
}

export default function DonateSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center p-12">
          <Loader2 className="h-6 w-6 animate-spin text-[#E06D1B]" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
