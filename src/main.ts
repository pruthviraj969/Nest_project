import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { TokenInterceptor } from './common/interceptors/token.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

   app.useGlobalInterceptors(new TransformInterceptor());
   app.useGlobalFilters(new GlobalExceptionFilter());
  //  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(app.get(TokenInterceptor));

  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
