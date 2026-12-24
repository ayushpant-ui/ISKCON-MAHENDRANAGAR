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
  UploadedFiles,
} from "@nestjs/common";
import {
  FileFieldsInterceptor,
  FilesInterceptor,
} from "@nestjs/platform-express";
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

  // Admin only: POST /api/events (banner + optional multiple gallery photos)
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: "banner", maxCount: 1 },
        { name: "photos", maxCount: 10 },
      ],
      {
        storage: memoryStorage(),
        limits: { fileSize: 5 * 1024 * 1024 },
      }
    )
  )
  create(
    @Body() dto: CreateEventDto,
    @UploadedFiles()
    files?: {
      banner?: Express.Multer.File[];
      photos?: Express.Multer.File[];
    }
  ) {
    const banner = files?.banner?.[0];
    const photos = files?.photos ?? [];
    return this.eventsService.create(dto, banner, photos);
  }

  // Admin only: POST /api/events/:id/photos (add more photos to existing event)
  @Post(":id/photos")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @UseInterceptors(
    FilesInterceptor("photos", 10, {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 },
    })
  )
  addPhotos(
    @Param("id") id: string,
    @UploadedFiles() files: Express.Multer.File[]
  ) {
    return this.eventsService.addPhotos(id, files || []);
  }

  // Admin only: DELETE /api/events/:id/photos/:photoId
  @Delete(":id/photos/:photoId")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  removePhoto(@Param("id") id: string, @Param("photoId") photoId: string) {
    return this.eventsService.removePhoto(id, photoId);
  }

  // Admin only: DELETE /api/events/:id
  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  remove(@Param("id") id: string) {
    return this.eventsService.remove(id);
  }
}
