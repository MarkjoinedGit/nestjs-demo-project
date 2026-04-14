import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderItem } from './order-item.entity';
import { CreateOrderItemDto } from './dto/create-order-item.dto';

@Injectable()
export class OrderItemsService {
    constructor(
        @InjectRepository(OrderItem)
        private readonly orderItemRepo: Repository<OrderItem>,
    ) { }

    async create(dto: Partial<CreateOrderItemDto>) {
        const item = this.orderItemRepo.create(dto);
        return this.orderItemRepo.save(item);
    }

    async findAll() {
        return this.orderItemRepo.find({ relations: ['order', 'product'] });
    }

    async findOne(id: number) {
        return this.orderItemRepo.findOne({ where: { id }, relations: ['order', 'product'] });
    }

    async update(id: number, dto: Partial<CreateOrderItemDto>) {
        await this.orderItemRepo.update(id, dto);
        return this.findOne(id);
    }

    async remove(id: number) {
        return this.orderItemRepo.delete(id);
    }
}
