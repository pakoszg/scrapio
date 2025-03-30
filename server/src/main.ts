import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
import { PrismaClientExceptionFilter } from './prisma-client-exception/prisma-client-exception.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { DatabaseLogger } from './modules/logger/logger.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const logger = app.get(DatabaseLogger);
  app.useLogger(logger);

  const config = new DocumentBuilder()
    .setTitle('Scraper')
    .setDescription('The Scraper API description')
    .setVersion('0.1')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const { httpAdapter } = app.get(HttpAdapterHost);

  app.useGlobalFilters(new PrismaClientExceptionFilter(httpAdapter));
  app.use(helmet());
  app.enableCors({
    origin: new RegExp(process.env.CORS_ORIGINS),
    methods: ['GET', 'HEAD', 'OPTIONS'],
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });
  await app.listen(process.env.PORT ?? 9999);
}
bootstrap();
