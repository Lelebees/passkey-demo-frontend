import type {PageServerLoad} from "./$types"
import {UserDto} from "$lib/types/UserDto";
import {type Actions, error, fail} from "@sveltejs/kit";
import {BACKEND_URL} from "$env/static/private";

export const load: PageServerLoad = async ({cookies, fetch}) => {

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

export const actions = {
    updateUser: async ({request, fetch, cookies}) => {
        const formData = await request.formData()
        const accessToken = cookies.get("access_token")
        const response = await fetch(BACKEND_URL + "/users/me", {
            method: "PUT",
            headers: {
                "Authorization": "Bearer " + accessToken,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: formData.get("email"),
                displayName: formData.get("displayName")
            })
        })
        if (!response.ok) {
            error(response.status, await response.json())
        }
    },
    start: async ({cookies, request, fetch}) => {
        const data = await request.formData();

        const response = await fetch(BACKEND_URL + "/authentication/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({})
        })
        if (!response.ok) {
            console.warn(await response.json())
            return fail(response.status)
        }
        const body = await response.json()
        cookies.set("session", body.sessionId, {path: "/"})
        return {success: true, options: JSON.stringify(body.options)}
    },

    finish: async ({request, fetch}) => {
        const data = await request.json()
        if (!data) {
            return fail(400, {missing: true})
        }
        const response = await fetch(BACKEND_URL + "/authentication/register", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "User-Agent": request.headers.get("User-Agent") ?? "svelte on node. client User-Agent not found"
            },
            body: JSON.stringify(data)
        })

        if (!response.ok) {
            console.warn(response.status + ": " + response.statusText.toString() + ". " + await response.json())
            return fail(response.status)
        }
        return await response.json()
    },
    cancel: async ({fetch}) => {
        await fetch(BACKEND_URL + "/authentication/register", {
            method: "DELETE",
        })
    }
} satisfies Actions