import { Module } from '@nestjs/common';
import { RiskAssessmentsService } from './risk-assessments.service';
import { RiskAssessmentsController } from './risk-assessments.controller';

@Module({
  providers: [RiskAssessmentsService],
  controllers: [RiskAssessmentsController],
  exports: [RiskAssessmentsService],
})
export class RiskAssessmentsModule {}
