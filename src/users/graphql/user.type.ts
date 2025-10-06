import { ObjectType, Field, ID } from '@nestjs/graphql';
  import { UserRole } from '../enums/user-role.enum';

@ObjectType()
export class User {
  @Field(() => ID)
  user_id: string;

  @Field()
  firstName: string;

  @Field()
  lastName: string;

  @Field()
  username: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  profile_picture?: string;

  @Field({ nullable: true })
  bio?: string;

  @Field(() => String)
  role: UserRole;

  @Field()
  level: number;

  @Field()
  created_at: Date;

  @Field()
  updated_at: Date;
}
