import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateControlDto } from './dto/create-control.dto';
import { UpdateControlDto } from './dto/update-control.dto';

@Injectable()
export class ControlsService {
  constructor(private prisma: PrismaService) {}

  async create(createControlDto: CreateControlDto) {
    return this.prisma.control.create({
      data: createControlDto,
    });
  }

  async findAll() {
    return this.prisma.control.findMany();
  }

  async findOne(id: number) {
    const control = await this.prisma.control.findUnique({
      where: { id },
    });

    if (!control) {
      throw new NotFoundException('Control no encontrado');
    }

    return control;
  }

  async update(id: number, updateControlDto: UpdateControlDto) {
    await this.findOne(id);

    return this.prisma.control.update({
      where: { id },
      data: updateControlDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    
    return this.prisma.control.delete({
      where: { id },
    });
  }
}
