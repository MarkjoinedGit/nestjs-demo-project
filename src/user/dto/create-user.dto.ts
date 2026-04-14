import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ example: 'Khoa Mai' })
    name: string;

    @ApiProperty({ example: 'dumami@example.com' })
    email: string;

    @ApiProperty({ example: '123' })
    password: string;

    @ApiProperty({ example: '0123456789', required: false })
    phone?: string;

    @ApiProperty({ example: 'HCMC', required: false })
    address?: string;
}
