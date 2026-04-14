import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
  ) {}

  async create(dto: CreateOrderDto) {
    const order = this.orderRepo.create(dto);
    return this.orderRepo.save(order);
  }

  async findAll() {
    return this.orderRepo.find({ relations: ['user', 'items'] });
  }

  async findOne(id: number) {
    return this.orderRepo.findOne({ where: { id }, relations: ['user', 'items'] });
  }

  async update(id: number, dto: Partial<CreateOrderDto>) {
    await this.orderRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.orderRepo.delete(id);
  }
}
