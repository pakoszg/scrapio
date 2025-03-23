import { NestFactory } from '@nestjs/core';
import { SchedulerModule } from './scheduler.module';
import { Logger } from '@nestjs/common';
import { DatabaseLogger } from '../logger/logger.service';

async function bootstrap() {
  const app = await NestFactory.create(SchedulerModule);

  const logger = app.get(DatabaseLogger);
  app.useLogger(logger);

  // The scheduler doesn't need to listen on any port
  // It just needs to be running to process scheduled jobs
  const standaloneLogger = new Logger('SchedulerStandalone');
  standaloneLogger.log('Scheduler service started successfully');

  // This is needed to keep the process running
  await app.init();
}

bootstrap().catch((error) => {
  console.error('Failed to start scheduler service:', error);
  process.exit(1);
});
