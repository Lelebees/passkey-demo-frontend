import type {PageServerLoad} from "./$types"
import {UserDto} from "$lib/types/UserDto";
import {error} from "@sveltejs/kit";
import {BACKEND_URL} from "$env/static/private";

export const load: PageServerLoad = async ({cookies}) => {

    const promise = fetch(BACKEND_URL + "/users/me", {
        method: "GET",
        headers: {
            authorization: "Bearer " + cookies.get("access_token")
        }
    }).then(async response => {
        if (response.ok) {
            return response.json()
        }
        if (response.status === 401) {
            cookies.delete("access_token", {path: "/"})
        }
        console.error(response.status, response.statusText, await response.json())
        error(response.status, (await response.json()).error)
    }).then((json: UserDto) => json)


    return {
        user: promise
    }
}