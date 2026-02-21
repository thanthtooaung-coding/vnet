import { ObjectType, Field, ID } from '@nestjs/graphql';
import { User } from '../../user/entities/user.entity';
import { Post } from '../../post/entities/post.entity';

@ObjectType()
export class Comment {
  @Field(() => ID)
  _id: string;

  @Field(() => Post)
  post: Post;

  @Field(() => User)
  author: User;

  @Field()
  content: string;

  @Field(() => Comment, { nullable: true })
  parentComment?: Comment;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
