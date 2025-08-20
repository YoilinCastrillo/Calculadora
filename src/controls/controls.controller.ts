import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ControlsService } from './controls.service';
import { CreateControlDto } from './dto/create-control.dto';
import { UpdateControlDto } from './dto/update-control.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('controls')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('controls')
export class ControlsController {
  constructor(private readonly controlsService: ControlsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nuevo control' })
  @ApiResponse({ status: 201, description: 'Control creado exitosamente' })
  create(@Body() createControlDto: CreateControlDto) {
    return this.controlsService.create(createControlDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los controles' })
  @ApiResponse({ status: 200, description: 'Lista de controles' })
  findAll() {
    return this.controlsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener control por ID' })
  @ApiResponse({ status: 200, description: 'Control encontrado' })
  @ApiResponse({ status: 404, description: 'Control no encontrado' })
  findOne(@Param('id') id: string) {
    return this.controlsService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar control' })
  @ApiResponse({ status: 200, description: 'Control actualizado' })
  update(@Param('id') id: string, @Body() updateControlDto: UpdateControlDto) {
    return this.controlsService.update(+id, updateControlDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar control' })
  @ApiResponse({ status: 200, description: 'Control eliminado' })
  remove(@Param('id') id: string) {
    return this.controlsService.remove(+id);
  }
}
