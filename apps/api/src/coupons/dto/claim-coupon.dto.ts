import { Transform } from 'class-transformer';
import {
  IsString,
  Length,
  Matches,
} from 'class-validator';

export class ClaimCouponDto {
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Length(3, 180)
  @Matches(/\S/, {
    message: 'customerRef tidak boleh kosong.',
  })
  customerRef!: string;
}
