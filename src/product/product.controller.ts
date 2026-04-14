import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';

@ApiTags('products')
@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) { }

    // CREATE
    @Post()
    create(@Body() dto: CreateProductDto) {
        return this.productService.create(dto);
    }

    // READ ALL
    @Get()
    findAll() {
        return this.productService.findAll();
    }

    // READ ONE
    @Get(':id')
    findOne(@Param('id') id: number) {
        return this.productService.findOne(id);
    }

    // UPDATE
    @Put(':id')
    update(@Param('id') id: number, @Body() dto: Partial<CreateProductDto>) {
        return this.productService.update(id, dto);
    }

    // DELETE
    @Delete(':id')
    remove(@Param('id') id: number) {
        return this.productService.remove(id);
    }
}
