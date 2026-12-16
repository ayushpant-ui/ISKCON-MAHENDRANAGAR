import { Injectable, BadRequestException } from "@nestjs/common";
import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import { Readable } from "stream";

@Injectable()
export class UploadService {
  constructor() {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  }

  async uploadMedia(
    file: Express.Multer.File,
    folder: "iskcon/darshan" | "iskcon/events" | "iskcon/audio",
    resourceType: "image" | "video" = "image" // Use "video" for MP3/WAV kirtan & lecture audio
  ): Promise<{ url: string; publicId: string }> {
    if (!file) {
      throw new BadRequestException("No file provided");
    }

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: resourceType,
          ...(resourceType === "image" && {
            transformation: [
              { width: 1600, crop: "limit", quality: "auto", fetch_format: "auto" },
            ],
          }),
        },
        (error, result?: UploadApiResponse) => {
          if (error || !result) {
            return reject(
              new BadRequestException(error?.message || "Cloudinary upload failed")
            );
          }
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        }
      );

      Readable.from(file.buffer).pipe(uploadStream);
    });
  }

  async deleteMedia(
    publicId: string,
    resourceType: "image" | "video" = "image"
  ): Promise<void> {
    if (!publicId) return;
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  }
}
