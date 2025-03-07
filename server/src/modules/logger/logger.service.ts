import { ConsoleLogger, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DatabaseLogger extends ConsoleLogger {
  constructor(private prisma: PrismaService) {
    super(DatabaseLogger.name, {
      timestamp: true,
    });
  }

  override log(message: any, data?: string) {
    super.log(message);
    this.saveLogToDatabase({
      level: 'log',
      message,
      data,
      context: this.context,
    });
  }

  override async error(message: any, data?: string) {
    super.error(message);
    this.saveLogToDatabase({
      level: 'error',
      message,
      data,
      context: this.context,
    });
  }

  override warn(message: any, data?: string) {
    super.warn(message);
    this.saveLogToDatabase({
      level: 'warn',
      message,
      data,
      context: this.context,
    });
  }

  override async debug(message: any, data?: string) {
    super.debug(message);
    this.saveLogToDatabase({
      level: 'debug',
      message,
      data,
      context: this.context,
    });
  }

  override verbose(message: any, data?: string) {
    super.verbose(message);
    this.saveLogToDatabase({
      level: 'verbose',
      message,
      data,
      context: this.context,
    });
  }

  private async saveLogToDatabase({
    level,
    message,
    data,
    context,
  }: {
    level: string;
    message: any;
    data?: string;
    context?: string;
  }) {
    const messageStr =
      typeof message === 'object' ? JSON.stringify(message) : String(message);

    await this.prisma.log.create({
      data: {
        level,
        message: messageStr,
        data,
        context,
        timestamp: new Date(),
      },
    });
  }
}
