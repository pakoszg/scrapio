import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConsoleLogger } from '@nestjs/common/services';
import helmet from 'helmet';
import { PrismaClientExceptionFilter } from './prisma-client-exception/prisma-client-exception.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({
      timestamp: true,
      json: true,
      prefix: 'Scraper',
    }),
  });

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
  app.enableCors();
  await app.listen(process.env.PORT ?? 9999);
}
bootstrap();
