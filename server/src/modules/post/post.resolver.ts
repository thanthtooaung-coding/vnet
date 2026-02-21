import { Resolver, Query, Mutation, Args, ID, Int, ResolveField, Parent } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PostService } from './post.service';
import { Post } from './entities/post.entity';
import { CreatePostInput } from './dto/create-post.input';
import { UpdatePostInput } from './dto/update-post.input';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserDocument } from '../user/schemas/user.schema';
import { UserService } from '../user/user.service';
import { PostDocument } from './schemas/post.schema';
import { User } from '../user/entities/user.entity';

@Resolver(() => Post)
export class PostResolver {
  constructor(
    private postService: PostService,
    private userService: UserService,
  ) {}

  @Query(() => [Post])
  async posts(
    @Args('limit', { type: () => Int, nullable: true, defaultValue: 20 }) limit: number,
    @Args('skip', { type: () => Int, nullable: true, defaultValue: 0 }) skip: number,
  ) {
    return this.postService.findAll(limit, skip);
  }

  @Query(() => Post)
  async post(@Args('id', { type: () => ID }) id: string) {
    return this.postService.findById(id);
  }

  @Query(() => [Post])
  async postsByUser(@Args('userId', { type: () => ID }) userId: string) {
    return this.postService.findByAuthor(userId);
  }

  @Mutation(() => Post)
  @UseGuards(JwtAuthGuard)
  async createPost(
    @CurrentUser() user: UserDocument,
    @Args('input') createInput: CreatePostInput,
  ) {
    return this.postService.create(user._id.toString(), createInput);
  }

  @Mutation(() => Post)
  @UseGuards(JwtAuthGuard)
  async updatePost(
    @CurrentUser() user: UserDocument,
    @Args('id', { type: () => ID }) id: string,
    @Args('input') updateInput: UpdatePostInput,
  ) {
    return this.postService.update(id, user._id.toString(), updateInput);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  async deletePost(
    @CurrentUser() user: UserDocument,
    @Args('id', { type: () => ID }) id: string,
  ) {
    return this.postService.delete(id, user._id.toString());
  }

  @ResolveField(() => Date)
  createdAt(@Parent() post: PostDocument) {
    return post.createdAt;
  }

  @ResolveField(() => Date)
  updatedAt(@Parent() post: PostDocument) {
    return post.updatedAt;
  }

  @ResolveField(() => [User])
  async likes(@Parent() post: PostDocument) {
    if (!post.likes || !Array.isArray(post.likes)) {
      return [];
    }
    return post.likes.filter((like: any) => 
      like && 
      like._id && 
      like.username && 
      like.email
    );
  }
}
