import {type Actions, error, redirect} from "@sveltejs/kit";
import {BACKEND_URL} from "$env/static/private";

export const actions = {
    default: async (event) => {
        const accessToken = event.cookies.get("access_token")
        event.cookies.delete("access_token", {path: "/"})
        const refreshToken = event.cookies.get("refresh_token")
        if (refreshToken) {
            const response = await fetch(BACKEND_URL + "/authentication/refresh", {
                method: "DELETE",
                headers: {
                    "Authorization": "Bearer " + accessToken
                }
            })
            if (!response.ok) {
                error(response.status, await response.json())
            }
            event.cookies.delete("refresh_token", {path: "/"})
        }
        redirect(303, "/")
    }
} satisfies Actions