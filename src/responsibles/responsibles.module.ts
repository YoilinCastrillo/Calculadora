import { Module } from '@nestjs/common';
import { ResponsiblesService } from './responsibles.service';
import { ResponsiblesController } from './responsibles.controller';

@Module({
  providers: [ResponsiblesService],
  controllers: [ResponsiblesController],
  exports: [ResponsiblesService],
})
export class ResponsiblesModule {}
