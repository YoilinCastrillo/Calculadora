import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ResponsiblesService } from './responsibles.service';
import { CreateResponsibleDto } from './dto/create-responsible.dto';
import { UpdateResponsibleDto } from './dto/update-responsible.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('responsibles')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('responsibles')
export class ResponsiblesController {
  constructor(private readonly responsiblesService: ResponsiblesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nuevo responsable' })
  @ApiResponse({ status: 201, description: 'Responsable creado exitosamente' })
  create(@Body() createResponsibleDto: CreateResponsibleDto) {
    return this.responsiblesService.create(createResponsibleDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los responsables' })
  @ApiResponse({ status: 200, description: 'Lista de responsables' })
  findAll() {
    return this.responsiblesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener responsable por ID' })
  @ApiResponse({ status: 200, description: 'Responsable encontrado' })
  @ApiResponse({ status: 404, description: 'Responsable no encontrado' })
  findOne(@Param('id') id: string) {
    return this.responsiblesService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar responsable' })
  @ApiResponse({ status: 200, description: 'Responsable actualizado' })
  update(@Param('id') id: string, @Body() updateResponsibleDto: UpdateResponsibleDto) {
    return this.responsiblesService.update(+id, updateResponsibleDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar responsable' })
  @ApiResponse({ status: 200, description: 'Responsable eliminado' })
  remove(@Param('id') id: string) {
    return this.responsiblesService.remove(+id);
  }
}
