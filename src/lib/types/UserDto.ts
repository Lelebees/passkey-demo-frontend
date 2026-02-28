import type {Transport} from "@sveltejs/kit";
import type {PasskeyDto} from "$lib/types/PasskeyDto";

export class UserDto {
    id: string;
    email: string;
    displayName: string;
    passkeys: PasskeyDto[]

    constructor(id: string, email: string, displayName: string, passkeys: PasskeyDto[]) {
        this.id = id;
        this.email = email
        this.displayName = displayName;
        this.passkeys = passkeys;
    }

    static transport: Transport = {
        UserDto: {
            encode: value => value instanceof UserDto && [value.id, value.email, value.displayName, value.passkeys],
            decode: ([id, email, displayName, passkeys]) => new UserDto(id, email, displayName, passkeys)
        }
    }
}