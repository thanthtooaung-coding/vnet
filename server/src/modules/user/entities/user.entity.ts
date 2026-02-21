import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field(() => ID)
  _id: string;

  @Field()
  email: string;

  @Field()
  username: string;

  @Field({ nullable: true })
  bio?: string;

  @Field({ nullable: true })
  avatar?: string;

  @Field({ nullable: true })
  coverImage?: string;

  @Field(() => [String])
  followers: string[];

  @Field(() => [String])
  following: string[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
