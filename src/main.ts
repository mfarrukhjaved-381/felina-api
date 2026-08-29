import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors();

  // Set global validation pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Swagger Configuration
  const config = new DocumentBuilder()
    .setTitle('FelinaAPI - Feline Registry Service')
    .setDescription(
      'A high-performance, production-grade NestJS RESTful API for feline registry, inventory, and health status management.',
    )
    .setVersion('1.0.0')
    .addTag('cats', 'Operations related to feline registration and lookup')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`🚀 FelinaAPI is running on: http://localhost:${port}`);
  console.log(
    `📖 Swagger API documentation is available at: http://localhost:${port}/api`,
  );
}
void bootstrap();
