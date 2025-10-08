import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { DeactivationType } from './enums/user-deactivation-type.enum';
import { UserHelpers } from './helpers/users.helpers';
import { DeactivateUserInput } from './dto/deactivate-user.input';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

  async create(createUserInput: CreateUserInput): Promise<User> {
    const createdUser = new this.userModel(createUserInput);
    return createdUser.save();
  }

  async findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }

  async findOne(user_id: string): Promise<User> {
    const user = await this.userModel.findOne({ user_id }).exec();
    if (!user) {
      throw new NotFoundException(`User with ID ${user_id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User> {
    const user = await this.userModel.findOne({ email }).exec();
    if (!user) {
      throw new NotFoundException(`User with email ${email} not found`);
    }
    return user;
  }

  async update(user_id: string, updateUserInput: UpdateUserInput): Promise<User> {
    const user = await this.userModel.findOneAndUpdate(
      { user_id },
      { ...updateUserInput, updated_at: new Date() },
      { new: true }
    ).exec();

    if (!user) {
      throw new NotFoundException(`User with ID ${user_id} not found`);
    }
    return user;
  }

  async remove(user_id: string): Promise<User> {
    const user = await this.userModel.findOneAndDelete({ user_id }).exec();
    if (!user) {
      throw new NotFoundException(`User with ID ${user_id} not found`);
    }
    return user;
  }

  async findByUsername(username: string): Promise<User> {
    const user = await this.userModel.findOne({ username }).exec();
    if (!user) {
      throw new NotFoundException(`User with username ${username} not found`);
    }
    return user;
  }

  async deactivateUser(user_id: string, deactivateUserInput: DeactivateUserInput): Promise<User> {
    const user = await this.userModel.findOneAndUpdate(
      { user_id },
      { isActivated: false, deactivationType: deactivateUserInput.type, autoReactivateAt: UserHelpers.determinateAutoReactivatedAt(deactivateUserInput) },
      { new: true }
    ).exec();

    if (!user) {
      throw new NotFoundException(`User with ID ${user_id} not found`);
    }

    return user;
  }
  async activateUser(user_id: string): Promise<User> {
    const user = await this.userModel.findOneAndUpdate(
      { user_id },
      { isActivated: true, autoReactivateAt: null },
      { new: true }
    ).exec();
    if (!user) {
      throw new NotFoundException(`User with ID ${user_id} not found`);
    }
    return user;
  }
  async autoReactivateUser(user_id: string): Promise<User> {
    const user = await this.userModel.findOneAndUpdate(
      { user_id },
      { isActivated: true, autoReactivateAt: null },
      { new: true }
    ).exec();

    if (!user) {
      throw new NotFoundException(`User with ID ${user_id} not found`);
    }
    return user;
  }
}
