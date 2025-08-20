import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsArray, Min, Max, IsOptional } from 'class-validator';

export class CreateRiskAssessmentDto {
  @ApiProperty({ example: 1, description: 'ID del peligro' })
  @IsNumber()
  hazardId: number;

  @ApiProperty({ example: 1, description: 'ID de la tarea' })
  @IsNumber()
  taskId: number;

  @ApiProperty({ example: 3, description: 'Probabilidad (1-5)', minimum: 1, maximum: 5 })
  @IsNumber()
  @Min(1)
  @Max(5)
  probability: number;

  @ApiProperty({ example: 4, description: 'Severidad (1-5)', minimum: 1, maximum: 5 })
  @IsNumber()
  @Min(1)
  @Max(5)
  severity: number;

  @ApiProperty({ example: 1, description: 'ID del responsable' })
  @IsNumber()
  responsibleId: number;

  @ApiProperty({ example: [1, 2], description: 'IDs de los controles', required: false })
  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  controlIds?: number[];
}
