import { Module } from '@nestjs/common';

import { HardveraproScraperModule } from '../hardverapro/hardverapro.module';
import { SchedulerService } from './scheduler.service';

@Module({
  imports: [HardveraproScraperModule],
  providers: [SchedulerService],
})
export class SchedulerModule {}
