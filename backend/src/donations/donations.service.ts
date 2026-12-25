import * as crypto from "crypto";
import { Injectable } from "@nestjs/common";
import { PaymentMethod, PaymentStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service.js";
import { BaseDonationDto } from "./dto/base-donation.dto.js";

@Injectable()
export class DonationsService {
  constructor(private readonly prisma: PrismaService) {}

  generateReceiptNo(): string {
    return `RCP-${new Date().getFullYear()}-${crypto.randomInt(100000, 999999)}`;
  }

  async createPendingDonation(
    dto: BaseDonationDto,
    method: PaymentMethod,
    tempTransactionId: string
  ) {
    const receiptNo = this.generateReceiptNo();

    const donation = await this.prisma.donation.create({
      data: {
        receiptNo,
        sevaId: dto.sevaId,
        sevaTitle: dto.sevaTitle,
        amount: dto.amount,
        currency: "NPR",
        donorName: dto.donorName,
        phone: dto.phone,
        email: dto.email || null,
        gotraOrNote: dto.gotraOrNote || null,
        paymentMethod: method,
        paymentStatus: PaymentStatus.PENDING,
        transactionId: tempTransactionId,
      },
    });

    return donation;
  }

  findByTransactionId(transactionId: string) {
    return this.prisma.donation.findFirst({
      where: { transactionId },
    });
  }

  // Admin: List all donations
  findAll(status?: string) {
    const validStatus =
      status && Object.values(PaymentStatus).includes(status as PaymentStatus)
        ? (status as PaymentStatus)
        : undefined;

    return this.prisma.donation.findMany({
      where: validStatus ? { paymentStatus: validStatus } : undefined,
      orderBy: { createdAt: "desc" },
    });
  }

  // Admin: Verify or update status
  updateStatus(
    id: string,
    paymentStatus: PaymentStatus,
    transactionId?: string
  ) {
    return this.prisma.donation.update({
      where: { id },
      data: {
        paymentStatus,
        ...(transactionId ? { transactionId } : {}),
      },
    });
  }

  // Admin: Delete invalid record
  remove(id: string) {
    return this.prisma.donation.delete({ where: { id } });
  }
}
