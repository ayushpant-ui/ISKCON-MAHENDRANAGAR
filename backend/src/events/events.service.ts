import { Injectable, NotFoundException } from "@nestjs/common";
import { EventCategory } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service.js";
import { UploadService } from "../upload/upload.service.js";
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
      include: {
        photos: { orderBy: { createdAt: "asc" } },
      },
      orderBy: [{ eventDate: "asc" }, { createdAt: "desc" }],
    });
  }

  async findOne(id: string) {
    const event = await this.prisma.event.findUnique({
      where: { id },
      include: {
        photos: { orderBy: { createdAt: "asc" } },
      },
    });
    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }
    return event;
  }

  async create(
    dto: CreateEventDto,
    banner?: Express.Multer.File,
    galleryFiles?: Express.Multer.File[]
  ) {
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

    const uploadedGallery: { imageUrl: string; publicId: string }[] = [];
    if (galleryFiles && galleryFiles.length > 0) {
      for (const file of galleryFiles) {
        const res = await this.uploadService.uploadMedia(
          file,
          "iskcon/events",
          "image"
        );
        uploadedGallery.push({ imageUrl: res.url, publicId: res.publicId });
      }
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
        photos:
          uploadedGallery.length > 0
            ? { createMany: { data: uploadedGallery } }
            : undefined,
      },
      include: {
        photos: { orderBy: { createdAt: "asc" } },
      },
    });
  }

  async addPhotos(eventId: string, files: Express.Multer.File[]) {
    await this.findOne(eventId);

    const uploadedGallery: {
      eventId: string;
      imageUrl: string;
      publicId: string;
    }[] = [];

    for (const file of files) {
      const res = await this.uploadService.uploadMedia(
        file,
        "iskcon/events",
        "image"
      );
      uploadedGallery.push({
        eventId,
        imageUrl: res.url,
        publicId: res.publicId,
      });
    }

    if (uploadedGallery.length > 0) {
      await this.prisma.eventPhoto.createMany({ data: uploadedGallery });
    }

    return this.findOne(eventId);
  }

  async removePhoto(eventId: string, photoId: string) {
    const photo = await this.prisma.eventPhoto.findFirst({
      where: { id: photoId, eventId },
    });
    if (!photo) {
      throw new NotFoundException(`Photo not found for this event`);
    }

    await this.uploadService.deleteMedia(photo.publicId, "image");
    await this.prisma.eventPhoto.delete({ where: { id: photoId } });
    return { message: "Photo deleted successfully" };
  }

  async remove(id: string) {
    const existing = await this.findOne(id);

    if (existing.publicId) {
      await this.uploadService.deleteMedia(existing.publicId, "image");
    }

    for (const photo of existing.photos) {
      if (photo.publicId) {
        await this.uploadService.deleteMedia(photo.publicId, "image");
      }
    }

    await this.prisma.event.delete({ where: { id } });
    return { message: "Event and all photos deleted successfully" };
  }
}
