import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TelegrafModule } from 'nestjs-telegraf';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { BotUpdate } from './telegram/bot.update';
import { CategoriesModule } from './modules/categories/categories.module';
import { MongoModule } from './database/mongo/mongo.module';
import configuration from './config/configuration';
import { StoreApplicationsModule } from './modules/store-applications/store-applications.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [
    CategoriesModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    TelegrafModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        token: configService.getOrThrow<string>('TELEGRAM_BOT_TOKEN'),
      }),
    }),
    MongoModule,
    StoreApplicationsModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService, BotUpdate],
})
export class AppModule {}
