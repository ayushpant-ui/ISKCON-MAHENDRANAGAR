import "dotenv/config";
import * as crypto from "crypto";
import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";
import { PaymentMethod, PaymentStatus } from "@prisma/client";
import { DonationsService } from "../donations.service.js";
import { BaseDonationDto } from "../dto/base-donation.dto.js";

@Injectable()
export class EsewaService {
  private readonly productCode = process.env.ESEWA_PRODUCT_CODE || "EPAYTEST";
  private readonly secretKey = process.env.ESEWA_SECRET_KEY || "";
  private readonly formUrl =
    process.env.ESEWA_FORM_URL ||
    "https://rc-epay.esewa.com.np/api/epay/main/v2/form";
  private readonly statusUrl =
    process.env.ESEWA_STATUS_URL ||
    "https://rc-epay.esewa.com.np/api/epay/transaction/status/";
  private readonly frontendUrl =
    process.env.FRONTEND_URL || "http://localhost:3000";

  constructor(private readonly donationsService: DonationsService) {}

  private generateSignature(message: string): string {
    return crypto
      .createHmac("sha256", this.secretKey)
      .update(message)
      .digest("base64");
  }

  // 1. Create PENDING donation + return signed eSewa form payload
  async initiate(dto: BaseDonationDto) {
    const transactionUuid = `ISKCON-${Date.now()}-${crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    const totalAmount = dto.amount.toString();

    const donation = await this.donationsService.createPendingDonation(
      dto,
      PaymentMethod.ESEWA,
      transactionUuid
    );

    // Order MUST be: total_amount, transaction_uuid, product_code
    const signatureString = `total_amount=${totalAmount},transaction_uuid=${transactionUuid},product_code=${this.productCode}`;
    const signature = this.generateSignature(signatureString);

    return {
      formUrl: this.formUrl,
      payload: {
        amount: totalAmount,
        tax_amount: "0",
        total_amount: totalAmount,
        transaction_uuid: transactionUuid,
        product_code: this.productCode,
        product_service_charge: "0",
        product_delivery_charge: "0",
        success_url: `${this.frontendUrl}/donate/success`,
        failure_url: `${this.frontendUrl}/donate/failure`,
        signed_field_names: "total_amount,transaction_uuid,product_code",
        signature,
      },
      receiptNo: donation.receiptNo,
    };
  }

  // 2. Decode callback + verify directly with eSewa Status Check API
  async verify(encodedData: string) {
    let decoded: {
      transaction_code?: string;
      status?: string;
      total_amount?: string | number;
      transaction_uuid?: string;
      product_code?: string;
    };

    try {
      const jsonStr = Buffer.from(encodedData, "base64").toString("utf-8");
      decoded = JSON.parse(jsonStr);
    } catch {
      throw new BadRequestException("Invalid Base64 payment data from eSewa");
    }

    const { transaction_uuid, total_amount, product_code } = decoded;
    if (!transaction_uuid || !total_amount || !product_code) {
      throw new BadRequestException("Missing required eSewa response fields");
    }

    const donation =
      await this.donationsService.findByTransactionId(transaction_uuid);
    if (!donation) {
      throw new NotFoundException("Matching donation record not found");
    }

    const cleanAmount = String(total_amount).replace(/,/g, "");
    const verifyUrl = `${this.statusUrl}?product_code=${encodeURIComponent(
      product_code
    )}&total_amount=${encodeURIComponent(
      cleanAmount
    )}&transaction_uuid=${encodeURIComponent(transaction_uuid)}`;

    const response = await fetch(verifyUrl);
    if (!response.ok) {
      throw new BadRequestException("Failed to verify transaction with eSewa");
    }

    const statusData = (await response.json()) as {
      status: string;
      ref_id?: string;
      total_amount: number;
    };

    if (statusData.status !== "COMPLETE") {
      await this.donationsService.updateStatus(
        donation.id,
        PaymentStatus.FAILED
      );
      throw new BadRequestException(
        `Payment not completed (status: ${statusData.status})`
      );
    }

    return this.donationsService.updateStatus(
      donation.id,
      PaymentStatus.COMPLETED,
      statusData.ref_id || decoded.transaction_code || transaction_uuid
    );
  }
}
