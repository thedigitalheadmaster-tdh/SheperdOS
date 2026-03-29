import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { TenancyGuard } from './common/guards/tenancy.guard';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Security
  app.use(helmet());
  app.enableCors(); // Allow all for MVP dev, can restrict later

  // Global Config
  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties not in DTO
      transform: true, // Auto-transform payloads to DTO instances
      forbidNonWhitelisted: true, // Throw error if extra props found
    }),
  );

  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalGuards(new TenancyGuard());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
