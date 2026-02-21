import { Resolver, Query, Mutation, Args, ID, ResolveField, Parent } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './entities/user.entity';
import { UpdateProfileInput } from './dto/update-profile.input';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserDocument } from './schemas/user.schema';

@Resolver(() => User)
export class UserResolver {
  constructor(private userService: UserService) {}

  @Query(() => User)
  async user(@Args('id', { type: () => ID }) id: string) {
    return this.userService.findById(id);
  }

  @Query(() => User)
  async userByUsername(@Args('username') username: string) {
    return this.userService.findByUsername(username);
  }

  @Query(() => [User])
  async users() {
    return this.userService.findAll();
  }

  @Query(() => User)
  @UseGuards(JwtAuthGuard)
  async me(@CurrentUser() user: UserDocument) {
    return user;
  }

  @Mutation(() => User)
  @UseGuards(JwtAuthGuard)
  async updateProfile(
    @CurrentUser() user: UserDocument,
    @Args('input') updateInput: UpdateProfileInput,
  ) {
    return this.userService.updateProfile(user._id.toString(), updateInput);
  }

  @Mutation(() => User)
  @UseGuards(JwtAuthGuard)
  async followUser(
    @CurrentUser() user: UserDocument,
    @Args('userId', { type: () => ID }) userId: string,
  ) {
    return this.userService.followUser(user._id.toString(), userId);
  }

  @Mutation(() => User)
  @UseGuards(JwtAuthGuard)
  async unfollowUser(
    @CurrentUser() user: UserDocument,
    @Args('userId', { type: () => ID }) userId: string,
  ) {
    return this.userService.unfollowUser(user._id.toString(), userId);
  }

  @ResolveField(() => Date)
  createdAt(@Parent() user: UserDocument) {
    return user.createdAt;
  }

  @ResolveField(() => Date)
  updatedAt(@Parent() user: UserDocument) {
    return user.updatedAt;
  }
}
