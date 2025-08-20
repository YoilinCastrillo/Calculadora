import { Module } from '@nestjs/common';
import { HazardsService } from './hazards.service';
import { HazardsController } from './hazards.controller';
import { PrismaModule } from '../prisma/prisma.module';


@Module({
  imports: [PrismaModule],   // 👈 aquí lo conectas
  providers: [HazardsService],
  controllers: [HazardsController],
  exports: [HazardsService],
})
export class HazardsModule {}
