import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConsoleLogger } from '@nestjs/common/services';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({
      timestamp: true,
      json: true,
      prefix: 'Scraper',
    }),
  });
  app.use(helmet());
  app.enableCors();
  await app.listen(process.env.PORT ?? 9999);
}
bootstrap();
