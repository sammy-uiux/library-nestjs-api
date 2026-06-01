import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(helmet());

  app.enableCors({
    origin: ["http://localhost:4000"]
  });
  app.useGlobalPipes(new ValidationPipe());

  // To use Swagger
  const config = new DocumentBuilder()
  .setTitle("library-nestjs-api")
  .setDescription("API documentation for our simple library application")
  .setVersion("1.0")
  .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup("api", app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
