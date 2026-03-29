import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../users/schemas/user.schema';
import {
  StoreApplication,
  StoreApplicationSchema,
} from './schemas/store-application.schema';
import { StoreApplicationsController } from './store-applications.controller';
import { StoreApplicationsService } from './store-applications.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: StoreApplication.name, schema: StoreApplicationSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [StoreApplicationsController],
  providers: [StoreApplicationsService],
  exports: [StoreApplicationsService],
})
export class StoreApplicationsModule {}
