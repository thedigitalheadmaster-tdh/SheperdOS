import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, IsDateString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDonationDto {
    @IsOptional()
    @IsUUID()
    member_id?: string;

    @IsOptional()
    @IsUUID()
    event_id?: string;

    @IsNotEmpty()
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0.01)
    @Type(() => Number)
    amount: number;

    @IsNotEmpty()
    @IsString()
    category: string;

    @IsOptional()
    @IsDateString()
    donation_date?: string;

    @IsOptional()
    @IsString()
    payment_method?: string;

    @IsOptional()
    @IsString()
    notes?: string;
}
