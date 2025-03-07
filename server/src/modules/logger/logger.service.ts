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
      serviceName: this.context,
    });
  }

  override error(message: any, data?: string) {
    super.error(message);
    this.saveLogToDatabase({
      level: 'error',
      message,
      data,
      serviceName: this.context,
    });
  }

  override warn(message: any, data?: string) {
    super.warn(message);
    this.saveLogToDatabase({
      level: 'warn',
      message,
      data,
      serviceName: this.context,
    });
  }

  override debug(message: any, data?: string) {
    super.debug(message);
    this.saveLogToDatabase({
      level: 'debug',
      message,
      data,
      serviceName: this.context,
    });
  }

  override verbose(message: any, data?: string) {
    super.verbose(message);
    this.saveLogToDatabase({
      level: 'verbose',
      message,
      data,
      serviceName: this.context,
    });
  }

  private async saveLogToDatabase({
    level,
    message,
    data,
    serviceName,
  }: {
    level: string;
    message: any;
    data?: string;
    serviceName?: string;
  }) {
    const messageStr =
      typeof message === 'object' ? JSON.stringify(message) : String(message);

    this.prisma.log.create({
      data: {
        level,
        message: messageStr,
        data,
        service_name: serviceName,
        timestamp: new Date(),
      },
    });
  }
}
