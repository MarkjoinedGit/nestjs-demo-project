import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UserController {
    constructor(private userService: UserService) { }

    @Post()
    async create(@Body() dto: Partial<CreateUserDto>) {
        return this.userService.create(dto)
    }

    @Get()
    async findAll() {
        return this.userService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: number) {
        return this.userService.findOne(id)
    }

    @Put(':id')
    async update(@Param('id') id: number, @Body() dto: Partial<CreateUserDto>) {
        return this.userService.update(id, dto)
    }

    @Delete()
    async remove(@Param('id') id: number) {
        return this.userService.remove(id)
    }
}
