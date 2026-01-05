import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { CourseModule } from './course/course.module';
import { AppConfigProvider } from './common/providers/app-config.provider';
import { TokenInterceptor } from './common/interceptors/token.interceptor';

@Module({
  imports: [AuthModule, UserModule, ConfigModule.forRoot(), MongooseModule.forRoot(process.env.MONGODB_URL as string), CourseModule],
  controllers: [AppController],
  providers: [TokenInterceptor, AppService, AppConfigProvider],
})
export class AppModule {}
