import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateStoreApplicationDto } from './dto/create-store-application.dto';
import {
  StoreApplication,
  StoreApplicationDocument,
  StoreApplicationStatus,
} from './schemas/store-application.schema';
import { User, UserDocument, UserRole } from '../users/schemas/user.schema';

@Injectable()
export class StoreApplicationsService {
  constructor(
    @InjectModel(StoreApplication.name)
    private readonly storeApplicationModel: Model<StoreApplicationDocument>,
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(createStoreApplicationDto: CreateStoreApplicationDto) {
    const user = await this.userModel.findOne({
      telegramId: createStoreApplicationDto.telegramId,
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.roles.includes(UserRole.SELLER)) {
      throw new ConflictException('User already has seller role');
    }

    const existingPendingApplication =
      await this.storeApplicationModel.findOne({
        telegramId: createStoreApplicationDto.telegramId,
        status: StoreApplicationStatus.PENDING,
      });

    if (existingPendingApplication) {
      throw new ConflictException(
        'Pending store application already exists for this user',
      );
    }

    const storeApplication = new this.storeApplicationModel({
      ...createStoreApplicationDto,
      userId: user._id,
      status: StoreApplicationStatus.PENDING,
    });

    return storeApplication.save();
  }

  async findAll() {
    return this.storeApplicationModel.find().sort({ createdAt: -1 });
  }

  async findPending() {
    return this.storeApplicationModel
      .find({ status: StoreApplicationStatus.PENDING })
      .sort({ createdAt: -1 });
  }
}
