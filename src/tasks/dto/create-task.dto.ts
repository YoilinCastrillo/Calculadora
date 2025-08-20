import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateTaskDto {
  @ApiProperty({ example: 'Trabajo en altura' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Instalación de equipos en altura', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'Mantenimiento' })
  @IsString()
  department: string;
}
