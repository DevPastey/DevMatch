import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { randomUUID } from 'crypto';
import { HydratedDocument } from 'mongoose';

export type ProfileDocument = HydratedDocument<Profile>;

@Schema({ timestamps: true })
export class Profile {
  @Prop({ default: () => randomUUID() })
  _id: string;

  @Prop({ required: true, unique: true })
  username: string;

  @Prop()
  description: string;
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);
