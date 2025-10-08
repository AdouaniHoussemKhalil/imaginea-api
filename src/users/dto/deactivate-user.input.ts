import { Field, InputType } from "@nestjs/graphql";
import { DeactivationType } from "../enums/user-deactivation-type.enum";

@InputType()
export class DeactivateUserInput {
    @Field(() => String, { defaultValue: DeactivationType.BY_APP })
    type?: DeactivationType;
    @Field()
    cause: string;
}