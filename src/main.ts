import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  const startPort = Number(process.env.PORT) || 4000;
  const maxAttempts = 10;

  const config = new DocumentBuilder()
    .setTitle('Marketplace API')
    .setDescription('Telegram Mini App marketplace API')
    .setVersion('1.0')
    .addTag('marketplace')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('docs', app, document);

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const port = startPort + attempt;
    try {
      await app.listen(port);
      logger.log(`Application is running on port ${port}`);
      return;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EADDRINUSE') {
        throw error;
      }

      logger.warn(`Port ${port} is already in use, trying ${port + 1}`);
    }
  }

  throw new Error(
    `Could not start the server. Tried ports ${startPort}-${startPort + maxAttempts - 1}.`,
  );
}
bootstrap();
