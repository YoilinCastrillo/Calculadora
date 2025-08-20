import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRiskAssessmentDto } from './dto/create-risk-assessment.dto';
import { UpdateRiskAssessmentDto } from './dto/update-risk-assessment.dto';

@Injectable()
export class RiskAssessmentsService {
  constructor(private prisma: PrismaService) {}

  // Calcular riesgo inicial: probabilidad × severidad
  private calculateInitialRisk(probability: number, severity: number): number {
    return probability * severity;
  }

  // Calcular riesgo residual basado en la efectividad de los controles
// Calcular riesgo residual basado en la efectividad de los controles
private async calculateResidualRisk(initialRisk: number, controlIds: number[]): Promise<number> {
  if (!controlIds || controlIds.length === 0) {
    return initialRisk;
  }

  const controls = await this.prisma.control.findMany({
    where: { id: { in: controlIds } },
    select: { effectiveness: true },
  });

  if (controls.length === 0) {
    return initialRisk;
  }

  const averageEffectiveness =
    controls.reduce((sum, c) => sum + c.effectiveness, 0) / controls.length;

  // Riesgo residual = riesgo inicial × (1 - efectividad promedio), redondeado y no negativo
  const residual = Math.round(initialRisk * (1 - averageEffectiveness));
  return Math.max(residual, 0);
}


  // Obtener nivel de riesgo con colores
  private getRiskLevel(risk: number): { level: string; color: string } {
    if (risk <= 5) {
      return { level: 'Bajo', color: 'green' };
    } else if (risk <= 10) {
      return { level: 'Medio', color: 'yellow' };
    } else if (risk <= 15) {
      return { level: 'Alto', color: 'orange' };
    } else {
      return { level: 'Crítico', color: 'red' };
    }
  }

  async create(createRiskAssessmentDto: CreateRiskAssessmentDto, userId: number) {
    const { probability, severity, controlIds, ...rest } = createRiskAssessmentDto;
    
    // Calcular riesgo inicial
    const initialRisk = this.calculateInitialRisk(probability, severity);
    
    // Calcular riesgo residual
    const residualRisk = await this.calculateResidualRisk(initialRisk, controlIds || []);

    // Crear la evaluación
    const assessment = await this.prisma.riskAssessment.create({
      data: {
        ...rest,
        probability,
        severity,
        initialRisk,
        residualRisk,
        userId,
        controls: controlIds ? {
          connect: controlIds.map(id => ({ id }))
        } : undefined,
      },
      include: {
        hazard: true,
        task: true,
        responsible: true,
        controls: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      }
    });

    return {
      ...assessment,
      initialRiskLevel: this.getRiskLevel(assessment.initialRisk),
      residualRiskLevel: assessment.residualRisk ? this.getRiskLevel(assessment.residualRisk) : null,
    };
  }

  async findAll() {
    const assessments = await this.prisma.riskAssessment.findMany({
      include: {
        hazard: true,
        task: true,
        responsible: true,
        controls: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return assessments.map(assessment => ({
      ...assessment,
      initialRiskLevel: this.getRiskLevel(assessment.initialRisk),
      residualRiskLevel: assessment.residualRisk ? this.getRiskLevel(assessment.residualRisk) : null,
    }));
  }

  async findOne(id: number) {
    const assessment = await this.prisma.riskAssessment.findUnique({
      where: { id },
      include: {
        hazard: true,
        task: true,
        responsible: true,
        controls: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      }
    });

    if (!assessment) {
      throw new NotFoundException('Evaluación de riesgo no encontrada');
    }

    return {
      ...assessment,
      initialRiskLevel: this.getRiskLevel(assessment.initialRisk),
      residualRiskLevel: assessment.residualRisk ? this.getRiskLevel(assessment.residualRisk) : null,
    };
  }

  async update(id: number, updateRiskAssessmentDto: UpdateRiskAssessmentDto) {
    await this.findOne(id);
    
    const { probability, severity, controlIds, ...rest } = updateRiskAssessmentDto;
    
    let initialRisk: number | undefined;
    let residualRisk: number | undefined;

    if (probability && severity) {
      initialRisk = this.calculateInitialRisk(probability, severity);
      residualRisk = await this.calculateResidualRisk(initialRisk, controlIds || []);
    }

    const assessment = await this.prisma.riskAssessment.update({
      where: { id },
      data: {
        ...rest,
        ...(probability && { probability }),
        ...(severity && { severity }),
        ...(initialRisk && { initialRisk }),
        ...(residualRisk && { residualRisk }),
        ...(controlIds && {
          controls: {
            set: controlIds.map(id => ({ id }))
          }
        }),
      },
      include: {
        hazard: true,
        task: true,
        responsible: true,
        controls: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      }
    });

    return {
      ...assessment,
      initialRiskLevel: this.getRiskLevel(assessment.initialRisk),
      residualRiskLevel: assessment.residualRisk ? this.getRiskLevel(assessment.residualRisk) : null,
    };
  }

  async remove(id: number) {
    await this.findOne(id);
    
    return this.prisma.riskAssessment.delete({
      where: { id },
    });
  }

  // Obtener estadísticas de riesgo
  async getRiskStatistics() {
    const assessments = await this.findAll();
    
    const totalAssessments = assessments.length;
    const lowRisk = assessments.filter(a => a.initialRisk <= 5).length;
    const mediumRisk = assessments.filter(a => a.initialRisk > 5 && a.initialRisk <= 10).length;
    const highRisk = assessments.filter(a => a.initialRisk > 10 && a.initialRisk <= 15).length;
    const criticalRisk = assessments.filter(a => a.initialRisk > 15).length;

    return {
      totalAssessments,
      riskDistribution: {
        low: { count: lowRisk, percentage: (lowRisk / totalAssessments) * 100 },
        medium: { count: mediumRisk, percentage: (mediumRisk / totalAssessments) * 100 },
        high: { count: highRisk, percentage: (highRisk / totalAssessments) * 100 },
        critical: { count: criticalRisk, percentage: (criticalRisk / totalAssessments) * 100 },
      }
    };
  }

  // Sugerir controles según el nivel de riesgo
  async suggestControls(riskLevel: number) {
    const controls = await this.prisma.control.findMany({
      where: {
        effectiveness: {
          gte: riskLevel > 15 ? 0.8 : riskLevel > 10 ? 0.6 : 0.4
        }
      },
      orderBy: {
        effectiveness: 'desc'
      },
      take: 5
    });

    return controls;
  }
}
