import { IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateDarshanDto {
  @IsString()
  @MinLength(3, { message: "Title must be at least 3 characters" })
  @MaxLength(120)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(250)
  caption?: string;

  @IsOptional()
  @IsString()
  darshanDate?: string;
}
