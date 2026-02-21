import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Post, PostDocument } from '../post/schemas/post.schema';

@Injectable()
export class ReactService {
  constructor(
    @InjectModel(Post.name) private postModel: Model<PostDocument>,
  ) {}

  async likePost(postId: string, userId: string): Promise<PostDocument> {
    const post = await this.postModel.findById(postId);
    if (!post) {
      throw new NotFoundException('Post not found');
    }

    const userIdString = userId.toString();
    const userIdObjectId = new Types.ObjectId(userIdString);
    
    const isLiked = post.likes.some(
      (likeId) => likeId.toString() === userIdString,
    );

    if (isLiked) {
      post.likes = post.likes.filter(
        (likeId) => likeId.toString() !== userIdString,
      );
    } else {
      post.likes.push(userIdObjectId);
    }

    const savedPost = await post.save();
    const populated = await savedPost.populate([
      { path: 'author', select: '_id username email avatar' },
      { path: 'likes', select: '_id username email avatar' },
    ]);
    
    if (populated.likes && Array.isArray(populated.likes)) {
      populated.likes = populated.likes.filter((like: any) => 
        like && 
        like._id && 
        like.username && 
        like.email
      );
    }
    
    return populated;
  }

  async isLiked(postId: string, userId: string): Promise<boolean> {
    const post = await this.postModel.findById(postId);
    if (!post) {
      return false;
    }

    return post.likes.some((likeId) => likeId.toString() === userId.toString());
  }
}
