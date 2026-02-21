import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Comment, CommentDocument } from './schemas/comment.schema';
import { PostService } from '../post/post.service';

@Injectable()
export class CommentService {
  constructor(
    @InjectModel(Comment.name) private commentModel: Model<CommentDocument>,
    private postService: PostService,
  ) {}

  async create(
    authorId: string,
    createInput: { postId: string; content: string; parentCommentId?: string },
  ): Promise<CommentDocument> {
    await this.postService.findById(createInput.postId);

    const comment = new this.commentModel({
      post: createInput.postId,
      author: authorId,
      content: createInput.content,
      parentComment: createInput.parentCommentId || null,
    });

    const savedComment = await comment.save();

    await this.postService.incrementCommentCount(createInput.postId);

    return savedComment.populate('author', 'username email avatar');
  }

  async findByPost(postId: string): Promise<CommentDocument[]> {
    return this.commentModel
      .find({ post: postId, parentComment: null })
      .populate('author', 'username email avatar')
      .sort({ createdAt: -1 })
      .exec();
  }

  async findReplies(parentCommentId: string): Promise<CommentDocument[]> {
    return this.commentModel
      .find({ parentComment: parentCommentId })
      .populate('author', 'username email avatar')
      .sort({ createdAt: 1 })
      .exec();
  }

  async findById(id: string): Promise<CommentDocument> {
    const comment = await this.commentModel
      .findById(id)
      .populate('author', 'username email avatar')
      .populate('post')
      .exec();

    if (!comment) {
      throw new NotFoundException('Comment not found');
    }
    return comment;
  }

  async update(commentId: string, userId: string, updateInput: { content?: string }): Promise<CommentDocument> {
    const comment = await this.findById(commentId);

    if (comment.author.toString() !== userId) {
      throw new ForbiddenException('You can only update your own comments');
    }

    if (updateInput.content !== undefined) {
      comment.content = updateInput.content;
    }

    return comment.save();
  }

  async delete(commentId: string, userId: string): Promise<boolean> {
    const comment = await this.findById(commentId);

    if (comment.author.toString() !== userId) {
      throw new ForbiddenException('You can only delete your own comments');
    }

    const postId = comment.post.toString();
    await this.commentModel.findByIdAndDelete(commentId);

    await this.postService.decrementCommentCount(postId);

    return true;
  }
}
