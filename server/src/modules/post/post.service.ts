import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './schemas/post.schema';

@Injectable()
export class PostService {
  constructor(
    @InjectModel(Post.name) private postModel: Model<PostDocument>,
  ) {}

  private filterNullLikes(post: PostDocument): PostDocument {
    if (post.likes && Array.isArray(post.likes)) {
      post.likes = post.likes.filter((like: any) => 
        like && 
        like._id && 
        like.username && 
        like.email
      );
    }
    return post;
  }

  async create(authorId: string, createInput: { content: string; images?: string[] }): Promise<PostDocument> {
    const post = new this.postModel({
      author: authorId,
      content: createInput.content,
      images: createInput.images || [],
    });
    const savedPost = await post.save();
    const populated = await savedPost.populate([
      { path: 'author', select: '_id username email avatar' },
      { path: 'likes', select: '_id username email avatar' },
    ]);
    return this.filterNullLikes(populated);
  }

  async findAll(limit = 20, skip = 0): Promise<PostDocument[]> {
    const posts = await this.postModel
      .find()
      .populate('author', '_id username email avatar')
      .populate('likes', '_id username email avatar')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip)
      .exec();
    return posts.map(post => this.filterNullLikes(post));
  }

  async findById(id: string): Promise<PostDocument> {
    const post = await this.postModel
      .findById(id)
      .populate('author', '_id username email avatar')
      .populate('likes', '_id username email avatar')
      .exec();
    
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return this.filterNullLikes(post);
  }

  async findByAuthor(authorId: string): Promise<PostDocument[]> {
    const posts = await this.postModel
      .find({ author: authorId })
      .populate('author', '_id username email avatar')
      .populate('likes', '_id username email avatar')
      .sort({ createdAt: -1 })
      .exec();
    return posts.map(post => this.filterNullLikes(post));
  }

  async update(postId: string, userId: string, updateInput: { content?: string; images?: string[] }): Promise<PostDocument> {
    const post = await this.findById(postId);
    
    if (post.author.toString() !== userId) {
      throw new ForbiddenException('You can only update your own posts');
    }

    if (updateInput.content !== undefined) {
      post.content = updateInput.content;
    }
    if (updateInput.images !== undefined) {
      post.images = updateInput.images;
    }

    const savedPost = await post.save();
    const populated = await savedPost.populate([
      { path: 'author', select: '_id username email avatar' },
      { path: 'likes', select: '_id username email avatar' },
    ]);
    return this.filterNullLikes(populated);
  }

  async delete(postId: string, userId: string): Promise<boolean> {
    const post = await this.findById(postId);
    
    if (post.author.toString() !== userId) {
      throw new ForbiddenException('You can only delete your own posts');
    }

    await this.postModel.findByIdAndDelete(postId);
    return true;
  }

  async incrementCommentCount(postId: string): Promise<void> {
    await this.postModel.findByIdAndUpdate(postId, { $inc: { commentCount: 1 } });
  }

  async decrementCommentCount(postId: string): Promise<void> {
    await this.postModel.findByIdAndUpdate(postId, { $inc: { commentCount: -1 } });
  }
}
