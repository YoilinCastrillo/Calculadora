import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { HazardsService } from './hazards.service';
import { CreateHazardDto } from './dto/create-hazard.dto';
import { UpdateHazardDto } from './dto/update-hazard.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('hazards')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('hazards')
export class HazardsController {
  constructor(private readonly hazardsService: HazardsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nuevo peligro' })
  @ApiResponse({ status: 201, description: 'Peligro creado exitosamente' })
  create(@Body() createHazardDto: CreateHazardDto) {
    return this.hazardsService.create(createHazardDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los peligros' })
  @ApiResponse({ status: 200, description: 'Lista de peligros' })
  findAll() {
    return this.hazardsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener peligro por ID' })
  @ApiResponse({ status: 200, description: 'Peligro encontrado' })
  @ApiResponse({ status: 404, description: 'Peligro no encontrado' })
  findOne(@Param('id') id: string) {
    return this.hazardsService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar peligro' })
  @ApiResponse({ status: 200, description: 'Peligro actualizado' })
  update(@Param('id') id: string, @Body() updateHazardDto: UpdateHazardDto) {
    return this.hazardsService.update(+id, updateHazardDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar peligro' })
  @ApiResponse({ status: 200, description: 'Peligro eliminado' })
  remove(@Param('id') id: string) {
    return this.hazardsService.remove(+id);
  }
}
