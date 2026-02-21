import { Resolver, Query, Mutation, Args, ID, ResolveField, Parent } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { CommentService } from './comment.service';
import { Comment } from './entities/comment.entity';
import { CreateCommentInput } from './dto/create-comment.input';
import { UpdateCommentInput } from './dto/update-comment.input';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserDocument } from '../user/schemas/user.schema';
import { CommentDocument } from './schemas/comment.schema';

@Resolver(() => Comment)
export class CommentResolver {
  constructor(private commentService: CommentService) {}

  @Query(() => [Comment])
  async commentsByPost(@Args('postId', { type: () => ID }) postId: string) {
    return this.commentService.findByPost(postId);
  }

  @Query(() => [Comment])
  async commentReplies(@Args('parentCommentId', { type: () => ID }) parentCommentId: string) {
    return this.commentService.findReplies(parentCommentId);
  }

  @Query(() => Comment)
  async comment(@Args('id', { type: () => ID }) id: string) {
    return this.commentService.findById(id);
  }

  @Mutation(() => Comment)
  @UseGuards(JwtAuthGuard)
  async createComment(
    @CurrentUser() user: UserDocument,
    @Args('input') createInput: CreateCommentInput,
  ) {
    return this.commentService.create(user._id.toString(), createInput);
  }

  @Mutation(() => Comment)
  @UseGuards(JwtAuthGuard)
  async updateComment(
    @CurrentUser() user: UserDocument,
    @Args('id', { type: () => ID }) id: string,
    @Args('input') updateInput: UpdateCommentInput,
  ) {
    return this.commentService.update(id, user._id.toString(), updateInput);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  async deleteComment(
    @CurrentUser() user: UserDocument,
    @Args('id', { type: () => ID }) id: string,
  ) {
    return this.commentService.delete(id, user._id.toString());
  }

  @ResolveField(() => Date)
  createdAt(@Parent() comment: CommentDocument) {
    return comment.createdAt;
  }

  @ResolveField(() => Date)
  updatedAt(@Parent() comment: CommentDocument) {
    return comment.updatedAt;
  }
}
