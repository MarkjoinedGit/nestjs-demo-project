import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsInt, Min } from 'class-validator';

export class CreateProductDto {
    @ApiProperty({ example: 'Laptop Dell XPS 13' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'Ultrabook cao cấp, mỏng nhẹ', required: false })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiProperty({ example: 1999.99 })
    @IsNumber({ maxDecimalPlaces: 2 })
    price: number;

    @ApiProperty({ example: 10 })
    @IsInt()
    @Min(0)
    stock: number;
}
