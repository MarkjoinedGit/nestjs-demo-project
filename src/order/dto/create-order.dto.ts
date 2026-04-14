import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsOptional } from 'class-validator';

export class CreateOrderDto {
    @ApiProperty({ example: 1, description: 'ID của user đặt hàng' })
    @IsNumber()
    userId: number;

    @ApiProperty({ example: 1999.99, description: 'Tổng giá trị đơn hàng' })
    @IsNumber({ maxDecimalPlaces: 2 })
    totalPrice: number;

    @ApiProperty({ example: 'pending', description: 'Trạng thái đơn hàng' })
    @IsString()
    status: string; // pending, paid, shipped, completed

    @ApiProperty({ required: false, description: 'Danh sách item trong đơn hàng' })
    @IsOptional()
    items?: any[]; // sẽ dùng CreateOrderItemDto để mô tả chi tiết
}
