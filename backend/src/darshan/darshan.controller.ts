import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  BadRequestException,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";
import { Role } from "@prisma/client";
import { DarshanService } from "./darshan.service.js";
import { CreateDarshanDto } from "./dto/create-darshan.dto.js";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard.js";
import { RolesGuard } from "../common/guards/roles.guard.js";
import { Roles } from "../common/decorators/roles.decorator.js";

@Controller("darshan")
export class DarshanController {
  constructor(private readonly darshanService: DarshanService) {}

  // Public: Used by Homepage (?limit=1) and /darshan Gallery
  @Get()
  findAll(
    @Query("limit", new ParseIntPipe({ optional: true })) limit?: number
  ) {
    return this.darshanService.findAll(limit);
  }

  // Admin Only: Uploads photo to Cloudinary and publishes Darshan
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @UseInterceptors(
    FileInterceptor("image", {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
      fileFilter: (_req, file, cb) => {
        if (!file.mimetype.match(/^image\/(jpeg|jpg|png|webp)$/)) {
          return cb(
            new BadRequestException("Only JPG, PNG, and WebP images are allowed"),
            false
          );
        }
        cb(null, true);
      },
    })
  )
  create(
    @Body() dto: CreateDarshanDto,
    @UploadedFile() file: Express.Multer.File
  ) {
    return this.darshanService.create(dto, file);
  }

  // Admin Only: Deletes Darshan from DB & Cloudinary
  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  remove(@Param("id") id: string) {
    return this.darshanService.remove(id);
  }
}
