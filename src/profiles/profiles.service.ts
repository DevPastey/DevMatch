import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Profile, ProfileDocument } from './schemas/profile.schema';
import { CreateProfileDto, UpdateProfileDto } from './dto/create-profile-dto';
// import { Profile } from './schemas/prrofile.schema';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectModel(Profile.name) private profileModel: Model<ProfileDocument>,
  ) {}

  async create(createProfileDto: CreateProfileDto): Promise<Profile> {
    const createdProfile = new this.profileModel(createProfileDto);
    return createdProfile.save();
  }

  async findAll(): Promise<Profile[]> {
    return this.profileModel.find().lean().exec();
  }

  async findById(id: string): Promise<Profile | null> {
    return this.profileModel.findById(id).lean().exec();
  }

  async findByIdAndUpdate(
    id: string,
    updateProfileDto: UpdateProfileDto,
  ): Promise<Profile | null> {
    return this.profileModel
      .findByIdAndUpdate(id, updateProfileDto, { new: true })
      .exec();
  }

  async findByIdAndDelete(id: string): Promise<Profile | null> {
    return this.profileModel.findByIdAndDelete(id).exec();
  }
}
