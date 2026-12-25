import { Module } from "@nestjs/common";
import { DonationsController } from "./donations.controller.js";
import { DonationsService } from "./donations.service.js";
import { EsewaService } from "./providers/esewa.service.js";
import { KhaltiService } from "./providers/khalti.service.js";
import { BankService } from "./providers/bank.service.js";
import { PrismaModule } from "../prisma/prisma.module.js";

@Module({
  imports: [PrismaModule],
  controllers: [DonationsController],
  providers: [DonationsService, EsewaService, KhaltiService, BankService],
})
export class DonationsModule {}
