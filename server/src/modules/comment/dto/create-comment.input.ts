import { InputType, Field, ID } from '@nestjs/graphql';
import { IsString, MaxLength, IsOptional, IsMongoId } from 'class-validator';

@InputType()
export class CreateCommentInput {
  @Field(() => ID)
  @IsMongoId()
  postId: string;

  @Field()
  @IsString()
  @MaxLength(2000)
  content: string;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsMongoId()
  parentCommentId?: string;
}
