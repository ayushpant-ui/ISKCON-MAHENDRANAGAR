import {
  IsString,
  IsNumber,
  IsOptional,
  IsEmail,
  Min,
  MinLength,
} from "class-validator";

export class BaseDonationDto {
  @IsString()
  sevaId: string;

  @IsString()
  sevaTitle: string;

  @IsNumber()
  @Min(10)
  amount: number;

  @IsString()
  @MinLength(2)
  donorName: string;

  @IsString()
  @MinLength(7)
  phone: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  gotraOrNote?: string;
}
