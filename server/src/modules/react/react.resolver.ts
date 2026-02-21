import { Resolver, Mutation, Query, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ReactService } from './react.service';
import { Post } from '../post/entities/post.entity';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserDocument } from '../user/schemas/user.schema';

@Resolver()
export class ReactResolver {
  constructor(private reactService: ReactService) {}

  @Mutation(() => Post)
  @UseGuards(JwtAuthGuard)
  async likePost(
    @CurrentUser() user: UserDocument,
    @Args('postId', { type: () => ID }) postId: string,
  ) {
    return this.reactService.likePost(postId, user._id.toString());
  }

  @Query(() => Boolean)
  @UseGuards(JwtAuthGuard)
  async isLiked(
    @CurrentUser() user: UserDocument,
    @Args('postId', { type: () => ID }) postId: string,
  ) {
    return this.reactService.isLiked(postId, user._id.toString());
  }
}
