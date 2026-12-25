import { IsString, IsNotEmpty } from "class-validator";

export class VerifyEsewaDto {
  @IsString()
  @IsNotEmpty()
  encodedData: string;
}
