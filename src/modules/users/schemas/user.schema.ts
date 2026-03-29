import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

export enum UserRole {
  BUYER = 'buyer',
  SELLER = 'seller',
  ADMIN = 'admin',
}

export enum ActiveRole {
  BUYER = 'buyer',
  SELLER = 'seller',
}

@Schema({
  timestamps: true,
  versionKey: false,
})
export class User {
  @Prop({ required: true, unique: true })
  telegramId!: number;

  @Prop({ required: true })
  firstName!: string;

  @Prop()
  lastName?: string;

  @Prop()
  username?: string;

  @Prop({ type: [String], enum: UserRole, default: [UserRole.BUYER] })
  roles!: UserRole[];

  @Prop({ type: String, enum: ActiveRole, default: ActiveRole.BUYER })
  activeRole!: ActiveRole;

  @Prop()
  storeId?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
