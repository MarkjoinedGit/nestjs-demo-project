import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class CreateOrderItemDto {
    @ApiProperty({ example: 1, description: 'ID của đơn hàng' })
    @IsNumber()
    orderId: number;

    @ApiProperty({ example: 5, description: 'ID của sản phẩm' })
    @IsNumber()
    productId: number;

    @ApiProperty({ example: 2, description: 'Số lượng sản phẩm' })
    @IsNumber()
    quantity: number;

    @ApiProperty({ example: 999.99, description: 'Giá tại thời điểm mua' })
    @IsNumber({ maxDecimalPlaces: 2 })
    price: number;
}
