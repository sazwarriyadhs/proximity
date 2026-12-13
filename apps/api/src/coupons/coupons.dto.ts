import {
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class ClaimCouponDto {
  @IsString()
  @MaxLength(180)
  customerRef!: string;
}

export class RedeemCouponDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  receiptRef?: string;
}
