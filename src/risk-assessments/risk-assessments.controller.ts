import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { RiskAssessmentsService } from './risk-assessments.service';
import { CreateRiskAssessmentDto } from './dto/create-risk-assessment.dto';
import { UpdateRiskAssessmentDto } from './dto/update-risk-assessment.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('risk-assessments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('risk-assessments')
export class RiskAssessmentsController {
  constructor(private readonly riskAssessmentsService: RiskAssessmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nueva evaluación de riesgo' })
  @ApiResponse({ status: 201, description: 'Evaluación creada exitosamente' })
  create(@Body() createRiskAssessmentDto: CreateRiskAssessmentDto, @Request() req) {
    return this.riskAssessmentsService.create(createRiskAssessmentDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las evaluaciones de riesgo' })
  @ApiResponse({ status: 200, description: 'Lista de evaluaciones' })
  findAll() {
    return this.riskAssessmentsService.findAll();
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Obtener estadísticas de riesgo' })
  @ApiResponse({ status: 200, description: 'Estadísticas de riesgo' })
  getStatistics() {
    return this.riskAssessmentsService.getRiskStatistics();
  }

  @Get('suggest-controls/:riskLevel')
  @ApiOperation({ summary: 'Sugerir controles según nivel de riesgo' })
  @ApiResponse({ status: 200, description: 'Controles sugeridos' })
  suggestControls(@Param('riskLevel') riskLevel: string) {
    return this.riskAssessmentsService.suggestControls(+riskLevel);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener evaluación de riesgo por ID' })
  @ApiResponse({ status: 200, description: 'Evaluación encontrada' })
  @ApiResponse({ status: 404, description: 'Evaluación no encontrada' })
  findOne(@Param('id') id: string) {
    return this.riskAssessmentsService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar evaluación de riesgo' })
  @ApiResponse({ status: 200, description: 'Evaluación actualizada' })
  update(@Param('id') id: string, @Body() updateRiskAssessmentDto: UpdateRiskAssessmentDto) {
    return this.riskAssessmentsService.update(+id, updateRiskAssessmentDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar evaluación de riesgo' })
  @ApiResponse({ status: 200, description: 'Evaluación eliminada' })
  remove(@Param('id') id: string) {
    return this.riskAssessmentsService.remove(+id);
  }
}
