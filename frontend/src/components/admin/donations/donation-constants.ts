import { PaymentMethod, PaymentStatus } from "@/types/donation";

export const STATUS_STYLES: Record<PaymentStatus, string> = {
  VERIFIED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  COMPLETED: "bg-blue-50 text-blue-700 border-blue-200",
  PENDING: "bg-amber-50 text-amber-800 border-amber-200",
  FAILED: "bg-red-50 text-red-700 border-red-200",
};

export const METHOD_LABELS: Record<PaymentMethod, string> = {
  ESEWA: "eSewa",
  KHALTI: "Khalti",
  FONEPAY_QR: "Fonepay QR",
  BANK_TRANSFER: "Bank Transfer",
};
