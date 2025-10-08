import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
import { UserRole } from '../enums/user-role.enum';
import { DeactivationType } from '../enums/user-deactivation-type.enum';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true, default: () => uuidv4() })
  user_id: string;

  @Prop({ required: true })
  firstName: string;

  @Prop({ required: true })
  lastName: string;

  @Prop({ required: true, unique: true })
  username: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop()
  profile_picture?: string;

  @Prop()
  bio?: string;

  @Prop({ 
    required: true, 
    enum: Object.values(UserRole),
    default: UserRole.VIEWER 
  })
  role: UserRole;

  @Prop({ default: 1 })
  level: number;

  @Prop({ default: true })
  isActivated: boolean;

  @Prop({
    enum: Object.values(DeactivationType),
    default: DeactivationType.NONE,
  })
  deactivationType: DeactivationType;

  @Prop({ type: Date, default: null })
  autoReactivateAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
