import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { UpdateProfileInput } from './dto/update-profile.input';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async findById(id: string): Promise<UserDocument> {
    const user = await this.userModel.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findByUsername(username: string): Promise<UserDocument> {
    const user = await this.userModel.findOne({ username });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findAll(): Promise<UserDocument[]> {
    return this.userModel.find().exec();
  }

  async updateProfile(userId: string, updateInput: UpdateProfileInput): Promise<UserDocument> {
    const user = await this.findById(userId);
    
    if (updateInput.bio !== undefined) {
      user.bio = updateInput.bio;
    }
    if (updateInput.avatar !== undefined) {
      user.avatar = updateInput.avatar;
    }
    if (updateInput.coverImage !== undefined) {
      user.coverImage = updateInput.coverImage;
    }

    return user.save();
  }

  async followUser(currentUserId: string, targetUserId: string): Promise<UserDocument> {
    if (currentUserId === targetUserId) {
      throw new ForbiddenException('Cannot follow yourself');
    }

    const currentUser = await this.findById(currentUserId);
    const targetUser = await this.findById(targetUserId);

    if (currentUser.following.includes(targetUserId)) {
      throw new ForbiddenException('Already following this user');
    }

    currentUser.following.push(targetUserId);
    targetUser.followers.push(currentUserId);

    await Promise.all([currentUser.save(), targetUser.save()]);

    return targetUser;
  }

  async unfollowUser(currentUserId: string, targetUserId: string): Promise<UserDocument> {
    const currentUser = await this.findById(currentUserId);
    const targetUser = await this.findById(targetUserId);

    if (!currentUser.following.includes(targetUserId)) {
      throw new ForbiddenException('Not following this user');
    }

    currentUser.following = currentUser.following.filter(
      (id) => id.toString() !== targetUserId,
    );
    targetUser.followers = targetUser.followers.filter(
      (id) => id.toString() !== currentUserId,
    );

    await Promise.all([currentUser.save(), targetUser.save()]);

    return targetUser;
  }
}
