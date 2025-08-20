import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHazardDto } from './dto/create-hazard.dto';
import { UpdateHazardDto } from './dto/update-hazard.dto';

@Injectable()
export class HazardsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createHazardDto: CreateHazardDto) {
    return this.prisma.hazard.create({
      data: createHazardDto,
    });
  }

  async findAll() {
    return this.prisma.hazard.findMany();
  }

  async findOne(id: number) {
    const hazard = await this.prisma.hazard.findUnique({
      where: { id },
    });

    if (!hazard) {
      throw new NotFoundException('Peligro no encontrado');
    }

    return hazard;
  }

  async update(id: number, updateHazardDto: UpdateHazardDto) {
    await this.findOne(id);

    return this.prisma.hazard.update({
      where: { id },
      data: updateHazardDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    
    return this.prisma.hazard.delete({
      where: { id },
    });
  }
}
