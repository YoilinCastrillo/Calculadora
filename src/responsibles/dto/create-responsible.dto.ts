import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail } from 'class-validator';

export class CreateResponsibleDto {
  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'juan.perez@empresa.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Mantenimiento' })
  @IsString()
  department: string;
}
