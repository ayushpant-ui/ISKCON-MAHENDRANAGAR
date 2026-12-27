import { apiFetch } from "@/lib/api";
import { DonationItem } from "@/types/donation";

export interface InitiateEsewaInput {
  sevaId: string;
  sevaTitle: string;
  amount: number;
  donorName: string;
  phone: string;
  email?: string;
  gotraOrNote?: string;
}

export interface EsewaInitiateResponse {
  formUrl: string;
  receiptNo: string;
  payload: {
    amount: string;
    tax_amount: string;
    total_amount: string;
    transaction_uuid: string;
    product_code: string;
    product_service_charge: string;
    product_delivery_charge: string;
    success_url: string;
    failure_url: string;
    signed_field_names: string;
    signature: string;
  };
}

export async function initiateEsewa(
  input: InitiateEsewaInput
): Promise<EsewaInitiateResponse> {
  return apiFetch<EsewaInitiateResponse>("/donations/esewa/initiate", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function verifyEsewa(encodedData: string): Promise<DonationItem> {
  return apiFetch<DonationItem>("/donations/esewa/verify", {
    method: "POST",
    body: JSON.stringify({ encodedData }),
  });
}
