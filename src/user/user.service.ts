import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepo: Repository<User>
    ) { }

    async create(dto: Partial<CreateUserDto>) {
        const user = this.userRepo.create(dto)
        return this.userRepo.save(user)
    }

    async findAll() {
        return this.userRepo.find()
    }

    async findOne(id: number) {
        return this.userRepo.findOne({ where: { id } })
    }

    async update(id: number, dto: Partial<CreateUserDto>) {
        await this.userRepo.update(id, dto)
        return this.findOne(id)
    }

    async remove(id: number) {
        return this.userRepo.delete(id)
    }
}
