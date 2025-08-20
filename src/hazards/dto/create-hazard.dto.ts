import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateHazardDto {
  @ApiProperty({ example: 'Caída desde altura' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Riesgo de caída al trabajar en alturas', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'Físico' })
  @IsString()
  category: string;
}
