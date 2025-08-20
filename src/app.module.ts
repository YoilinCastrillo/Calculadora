import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { HazardsModule } from './hazards/hazards.module';
import { TasksModule } from './tasks/tasks.module';
import { ControlsModule } from './controls/controls.module';
import { ResponsiblesModule } from './responsibles/responsibles.module';
import { RiskAssessmentsModule } from './risk-assessments/risk-assessments.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    HazardsModule,
    TasksModule,
    ControlsModule,
    ResponsiblesModule,
    RiskAssessmentsModule,
  ],
})
export class AppModule {}
