import { Injectable, NotFoundException } from "@nestjs/common";
import { EventCategory } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { UploadService } from "../modules/upload/upload.service";
import { CreateEventDto } from "./dto/create-event.dto.js";

@Injectable()
export class EventsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploadService: UploadService
  ) {}

  async findAll(category?: string) {
    const validCategory =
      category &&
      Object.values(EventCategory).includes(category as EventCategory)
        ? (category as EventCategory)
        : undefined;

    return this.prisma.event.findMany({
      where: validCategory ? { category: validCategory } : undefined,
      orderBy: [{ eventDate: "asc" }, { createdAt: "desc" }],
    });
  }

  async findOne(id: string) {
    const event = await this.prisma.event.findUnique({ where: { id } });
    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }
    return event;
  }

  async create(dto: CreateEventDto, banner?: Express.Multer.File) {
    let bannerUrl: string | null = null;
    let publicId: string | null = null;

    if (banner) {
      const uploaded = await this.uploadService.uploadMedia(
        banner,
        "iskcon/events",
        "image"
      );
      bannerUrl = uploaded.url;
      publicId = uploaded.publicId;
    }

    return this.prisma.event.create({
      data: {
        title: dto.title,
        titleNp: dto.titleNp || null,
        description: dto.description,
        descriptionNp: dto.descriptionNp || null,
        category: dto.category,
        eventDate: new Date(dto.eventDate),
        startTime: dto.startTime || null,
        venue: dto.venue,
        isFeatured: dto.isFeatured ?? false,
        bannerUrl,
        publicId,
      },
    });
  }

  async remove(id: string) {
    const existing = await this.findOne(id);

    if (existing.publicId) {
      await this.uploadService.deleteMedia(existing.publicId, "image");
    }

    await this.prisma.event.delete({ where: { id } });
    return { message: "Event deleted successfully" };
  }
}
