import { InputType, Field } from '@nestjs/graphql';
import { IsString, MaxLength, IsOptional } from 'class-validator';

@InputType()
export class UpdateCommentInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  content?: string;
}
