import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

export type StoreApplicationDocument = HydratedDocument<StoreApplication>;

export enum StoreApplicationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

@Schema({
  timestamps: true,
  versionKey: false,
})
export class StoreApplication {
  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  userId!: Types.ObjectId;

  @Prop({ required: true })
  telegramId!: number;

  @Prop({ required: true, trim: true })
  storeName!: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ required: true, trim: true })
  address!: string;

  @Prop({ required: true, trim: true })
  phone!: string;

  @Prop({ trim: true })
  telegramContact?: string;

  @Prop({ trim: true })
  workingHours?: string;

  @Prop({ trim: true })
  logoUrl?: string;

  @Prop({ trim: true })
  category?: string;

  @Prop({
    type: String,
    enum: StoreApplicationStatus,
    default: StoreApplicationStatus.PENDING,
  })
  status!: StoreApplicationStatus;

  @Prop({ trim: true })
  reviewComment?: string;

  @Prop()
  reviewedAt?: Date;
}

export const StoreApplicationSchema =
  SchemaFactory.createForClass(StoreApplication);
