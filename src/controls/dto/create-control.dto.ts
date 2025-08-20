import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, Min, Max } from 'class-validator';

export class CreateControlDto {
  @ApiProperty({ example: 'Uso de arnés de seguridad' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Equipo de protección personal para trabajo en altura', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'EPP' })
  @IsString()
  type: string;

  @ApiProperty({ example: 0.8, description: 'Efectividad del control (0-1)', minimum: 0, maximum: 1 })
  @IsNumber()
  @Min(0)
  @Max(1)
  effectiveness: number;
}
