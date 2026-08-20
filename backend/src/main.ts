import { INestApplication, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ApiModule } from './api/api.module';

function configureCors(app: INestApplication): void {
  if (process.env.NODE_ENV === 'development') {
    app.enableCors({ origin: '*' });
    return;
  }

  const allowedOrigins = process.env.ALLOWED_ORIGINS
    ?.split(';')
    .map((origin) => origin.trim())
    .filter(Boolean);

  // SECURITY FIX: Enforce a strict CORS policy in production.
  // The application now fails closed if ALLOWED_ORIGINS is missing, preventing permissive wildcard access.
  if (!allowedOrigins?.length) {
    throw new Error('ALLOWED_ORIGINS must be configured outside development');
  }

  app.enableCors({ origin: allowedOrigins });
}

async function bootstrap() {
  const app = await NestFactory.create(ApiModule);

  configureCors(app);

  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  await app.listen(Number(process.env.PORT ?? 3001));
}

bootstrap();