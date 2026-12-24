import {
  IsString,
  IsOptional,
  IsEnum,
  IsDateString,
  IsBoolean,
  MinLength,
} from "class-validator";
import { Transform } from "class-transformer";
import { EventCategory} from "@prisma/client";

export class CreateEventDto {
  @IsString()
  @MinLength(3)
  title: string;

  @IsOptional()
  @IsString()
  titleNp?: string;

  @IsString()
  @MinLength(5)
  description: string;

  @IsOptional()
  @IsString()
  descriptionNp?: string;

  @IsEnum(EventCategory)
  category: EventCategory;

  @IsDateString()
  eventDate: string;

  @IsOptional()
  @IsString()
  startTime?: string;

  @IsString()
  @MinLength(2)
  venue: string;

  @IsOptional()
  @Transform(({ value }) => value === "true" || value === true)
  @IsBoolean()
  isFeatured?: boolean;
}
