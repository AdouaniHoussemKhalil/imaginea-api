import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from './graphql/user.type';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { DeactivateUserInput } from './dto/deactivate-user.input';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Mutation(() => User)
  createUser(@Args('createUserInput') createUserInput: CreateUserInput) {
    return this.usersService.create(createUserInput);
  }

  @Query(() => [User], { name: 'users' })
  findAll() {
    return this.usersService.findAll();
  }

  @Query(() => User, { name: 'user' })
  findOne(@Args('user_id', { type: () => ID }) user_id: string) {
    return this.usersService.findOne(user_id);
  }

  @Mutation(() => User)
  updateUser(
    @Args('user_id', { type: () => ID }) user_id: string,
    @Args('updateUserInput') updateUserInput: UpdateUserInput,
  ) {
    return this.usersService.update(user_id, updateUserInput);
  }

  @Mutation(() => User)
  removeUser(@Args('user_id', { type: () => ID }) user_id: string) {
    return this.usersService.remove(user_id);
  }

  @Mutation(() => User)
  activateUser(@Args('user_id', {type: () => ID}) user_id: string){
    return this.usersService.activateUser(user_id);
  }
  @Mutation(() => User)
  deactivateUser(@Args('user_id', {type: () => ID}) user_id: string,@Args('deactivateUserInput') deactivateUserInput: DeactivateUserInput){
    return this.usersService.deactivateUser(user_id ,deactivateUserInput);
  }
}
