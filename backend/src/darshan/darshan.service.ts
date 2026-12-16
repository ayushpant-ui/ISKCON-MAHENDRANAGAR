import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { UploadService } from "../upload/upload.service.js";
import { CreateDarshanDto } from "./dto/create-darshan.dto.js";

@Injectable()
export class DarshanService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploadService: UploadService
  ) {}

  async create(dto: CreateDarshanDto, file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException("Darshan image file is required");
    }

    const uploaded = await this.uploadService.uploadMedia(
      file,
      "iskcon/darshan",
      "image"
    );

    return this.prisma.dailyDarshan.create({
      data: {
        title: dto.title,
        caption: dto.caption || null,
        imageUrl: uploaded.url,
        publicId: uploaded.publicId,
        darshanDate: dto.darshanDate ? new Date(dto.darshanDate) : new Date(),
      },
    });
  }

  async findAll(limit?: number) {
    return this.prisma.dailyDarshan.findMany({
      orderBy: [{ darshanDate: "desc" }, { createdAt: "desc" }],
      ...(limit && limit > 0 ? { take: limit } : {}),
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.dailyDarshan.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException("Darshan entry not found");
    }

    if (existing.publicId) {
      await this.uploadService.deleteMedia(existing.publicId, "image");
    }

    await this.prisma.dailyDarshan.delete({ where: { id } });
    return { message: "Darshan entry deleted successfully" };
  }
}
