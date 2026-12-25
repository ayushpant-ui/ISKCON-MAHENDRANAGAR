import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from "@nestjs/common";
import { PaymentStatus, Role } from "@prisma/client";
import { DonationsService } from "./donations.service.js";
import { EsewaService } from "./providers/esewa.service.js";
import { BaseDonationDto } from "./dto/base-donation.dto.js";
import { VerifyEsewaDto } from "./dto/verify-esewa.dto.js";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard.js";
import { RolesGuard } from "../common/guards/roles.guard.js";
import { Roles } from "../common/decorators/roles.decorator.js";

@Controller("donations")
export class DonationsController {
  constructor(
    private readonly donationsService: DonationsService,
    private readonly esewaService: EsewaService
  ) {}

  // Public: Initiate eSewa payment
  @Post("esewa/initiate")
  initiateEsewa(@Body() dto: BaseDonationDto) {
    return this.esewaService.initiate(dto);
  }

  // Public: Verify eSewa callback ?data=...
  @Post("esewa/verify")
  verifyEsewa(@Body() dto: VerifyEsewaDto) {
    return this.esewaService.verify(dto.encodedData);
  }

  // Admin only: List all donations
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  findAll(@Query("status") status?: string) {
    return this.donationsService.findAll(status);
  }

  // Admin only: Verify or update donation status
  @Patch(":id/status")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  updateStatus(
    @Param("id") id: string,
    @Body("paymentStatus") paymentStatus: PaymentStatus
  ) {
    return this.donationsService.updateStatus(id, paymentStatus);
  }

  // Admin only: Delete donation
  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  remove(@Param("id") id: string) {
    return this.donationsService.remove(id);
  }
}
