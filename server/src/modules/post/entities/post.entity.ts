import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../../user/entities/user.entity';

@ObjectType()
export class Post {
  @Field(() => ID)
  _id: string;

  @Field(() => User)
  author: User;

  @Field()
  content: string;

  @Field(() => [String])
  images: string[];

  @Field(() => [User])
  likes: User[];

  @Field()
  commentCount: number;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
