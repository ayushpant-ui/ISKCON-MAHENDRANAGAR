export type PaymentMethod =
  | "ESEWA"
  | "KHALTI"
  | "FONEPAY_QR"
  | "BANK_TRANSFER";

export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED" | "VERIFIED";

export interface DonationItem {
  id: string;
  receiptNo: string;
  sevaId: string;
  sevaTitle: string;
  amount: number;
  currency: string;
  donorName: string;
  phone: string;
  email?: string | null;
  gotraOrNote?: string | null;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  transactionId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DonationStats {
  totalAmount: number;
  verifiedAmount: number;
  pendingCount: number;
  totalCount: number;
}
