import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateResponsibleDto } from './dto/create-responsible.dto';
import { UpdateResponsibleDto } from './dto/update-responsible.dto';

@Injectable()
export class ResponsiblesService {
  constructor(private prisma: PrismaService) {}

  async create(createResponsibleDto: CreateResponsibleDto) {
    return this.prisma.responsible.create({
      data: createResponsibleDto,
    });
  }

  async findAll() {
    return this.prisma.responsible.findMany();
  }

  async findOne(id: number) {
    const responsible = await this.prisma.responsible.findUnique({
      where: { id },
    });

    if (!responsible) {
      throw new NotFoundException('Responsable no encontrado');
    }

    return responsible;
  }

  async update(id: number, updateResponsibleDto: UpdateResponsibleDto) {
    await this.findOne(id);

    return this.prisma.responsible.update({
      where: { id },
      data: updateResponsibleDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    
    return this.prisma.responsible.delete({
      where: { id },
    });
  }
}
