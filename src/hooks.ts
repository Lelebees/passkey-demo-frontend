import type {Transport} from "@sveltejs/kit";
import {UserDto} from "$lib/types/UserDto";
import {PasskeyDto} from "$lib/types/PasskeyDto";

export const transport: Transport = {
    ...UserDto.transport,
    ...PasskeyDto.transport
}