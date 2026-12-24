import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Query,
  Body,
  UseGuards,
  UseInterceptors,
  UploadedFile,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";
import { Role } from "@prisma/client";
import { EventsService } from "./events.service.js";
import { CreateEventDto } from "./dto/create-event.dto.js";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard.js";
import { RolesGuard } from "../common/guards/roles.guard.js";
import { Roles } from "../common/decorators/roles.decorator.js";

@Controller("events")
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  // Public: GET /api/events?category=FESTIVAL
  @Get()
  findAll(@Query("category") category?: string) {
    return this.eventsService.findAll(category);
  }

  // Public: GET /api/events/:id
  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.eventsService.findOne(id);
  }

  // Admin only: POST /api/events (multipart/form-data with optional "banner" file)
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @UseInterceptors(
    FileInterceptor("banner", {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    })
  )
  create(
    @Body() dto: CreateEventDto,
    @UploadedFile() banner?: Express.Multer.File
  ) {
    return this.eventsService.create(dto, banner);
  }

  // Admin only: DELETE /api/events/:id
  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  remove(@Param("id") id: string) {
    return this.eventsService.remove(id);
  }
}
