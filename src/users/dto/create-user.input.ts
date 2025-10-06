import { InputType, Field } from '@nestjs/graphql';
  import { UserRole } from '../enums/user-role.enum';

@InputType()
export class CreateUserInput {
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

  @Field(() => String, { defaultValue: UserRole.VIEWER })
  role?: UserRole;

  @Field({ defaultValue: 1 })
  level?: number;
}
