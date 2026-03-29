import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import {
  User,
  UserDocument,
  UserRole,
  ActiveRole,
} from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.userModel.findOne({
      telegramId: createUserDto.telegramId,
    });

    if (existingUser) {
      return existingUser;
    }

    const user = new this.userModel({
      ...createUserDto,
      roles: [UserRole.BUYER],
      activeRole: ActiveRole.BUYER,
    });

    return user.save();
  }

  async findAll() {
    return this.userModel.find().sort({ createdAt: -1 });
  }

  async findByTelegramId(telegramId: number) {
    const user = await this.userModel.findOne({ telegramId });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async becomeSeller(telegramId: number) {
    const user = await this.userModel.findOneAndUpdate(
      { telegramId },
      {
        $addToSet: { roles: UserRole.SELLER },
        $set: { activeRole: ActiveRole.SELLER },
      },
      { new: true },
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
}
