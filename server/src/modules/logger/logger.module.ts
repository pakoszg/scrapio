import { Global, Module } from '@nestjs/common';
import { DatabaseLogger } from './logger.service';

@Global()
@Module({
  providers: [DatabaseLogger],
  exports: [DatabaseLogger],
})
export class LoggerModule {}
