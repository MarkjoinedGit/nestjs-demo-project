import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { OrderItemsService } from './order-items.service';
import { OrderItem } from './order-item.entity';
import { CreateOrderItemDto } from './dto/create-order-item.dto';

@ApiTags('order-items')
@Controller('order-items')
export class OrderItemsController {
    constructor(private readonly orderItemService: OrderItemsService) { }

    @Post()
    create(@Body() dto: Partial<CreateOrderItemDto>) {
        return this.orderItemService.create(dto);
    }

    @Get()
    findAll() {
        return this.orderItemService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: number) {
        return this.orderItemService.findOne(id);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() dto: Partial<CreateOrderItemDto>) {
        return this.orderItemService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: number) {
        return this.orderItemService.remove(id);
    }
}
