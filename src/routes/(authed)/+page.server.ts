import type {PageServerLoad} from "./$types"
import type {UserDto} from "$lib/types/UserDto";
import {error} from "@sveltejs/kit";
import {BACKEND_URL} from "$env/static/private";

export const load: PageServerLoad = async ({cookies, fetch}) => {
    const data = fetch(BACKEND_URL + "/users/me", {
        method: "GET",
        headers: {
            authorization: "Bearer " + cookies.get("access_token")
        }
    }).then(async response => {
        if (response.ok) {
            return response.json().then((data: UserDto) => data)
        }
        if (response.status === 401) {
            cookies.delete("access_token", {path: "/"})
        }
        console.error(response.status, response.statusText, await response.json())
        error(response.status, (await response.json()).error)
    })
    return {
        user: data
    }
}