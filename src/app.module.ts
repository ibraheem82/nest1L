
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HelloModule } from './hello/hello.module';
import { ProductModule } from './product/product.module';
import { UserModule } from './user/user.module';
import { Module } from '@nestjs/common';
import Joi, * as joi from 'joi';
import appConfig from './config/app.config';


@Module({
  imports: [
    
    ConfigModule.forRoot({
      // envFilePath: path,
      load: [appConfig],
      isGlobal: true,
      validationSchema: joi.object({
        APP_NAME: Joi.string().default('defaultApp'),
      }),
    }),
    HelloModule,
     ProductModule,
      UserModule
    ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
