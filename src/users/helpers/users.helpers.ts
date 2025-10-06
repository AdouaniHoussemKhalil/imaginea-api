import { DeactivateUserInput } from "../dto/deactivate-user.input";
import { DeactivationType } from "../enums/user-deactivation-type.enum";

export class UserHelpers {
    // to improve
    static determinateAutoReactivatedAt(deactivateUserInput: DeactivateUserInput): Date | null {
        if (deactivateUserInput.type === DeactivationType.BY_APP) {
            return new Date();
        }
        return null;
    }

}