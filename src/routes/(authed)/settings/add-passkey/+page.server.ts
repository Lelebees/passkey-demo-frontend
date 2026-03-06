import type {Actions} from "./$types"
import {fail} from "@sveltejs/kit";
import {BACKEND_URL} from "$env/static/private";

export const actions = {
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

    finish: async ({request}) => {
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
    cancel: async () => {
        await fetch(BACKEND_URL + "/authentication/register", {
            method: "DELETE",
        })
    }
} satisfies Actions