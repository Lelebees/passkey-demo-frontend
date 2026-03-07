import {type Actions, fail} from "@sveltejs/kit";
import {BACKEND_URL} from "$env/static/private";

export const actions = {
    startAdd: async ({cookies, request, fetch}) => {
        const data = await request.formData();
        const hint = data.get("hints")
        if (!hint) {
            return fail(400, {missing: true})
        }
        const response = await fetch(BACKEND_URL + "/authentication/passkeys/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                authorization: "Bearer " + cookies.get("access_token")
            },
            body: JSON.stringify({
                "preferredMedium": hint
            })
        })
        if (!response.ok) {
            console.warn(await response.json())
            return fail(response.status)
        }
        const body = await response.json()
        cookies.set("session", body.sessionId, {path: "/"})
        return {success: true, options: JSON.stringify(body.options)}
    },

    finishAdd: async ({request, fetch, cookies}) => {
        const data = await request.json()
        if (!data) {
            return fail(400, {missing: true})
        }
        const response = await fetch(BACKEND_URL + "/authentication/passkeys/add", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "User-Agent": request.headers.get("User-Agent") ?? "svelte on node. client User-Agent not found",
                authorization: "Bearer " + cookies.get("access_token")
            },
            body: JSON.stringify(data)
        })

        if (!response.ok) {
            console.warn(response.status + ": " + response.statusText.toString() + ". " + await response.json())
            return fail(response.status)
        }
        return await response.json()
    },
    cancelAdd: async ({fetch, cookies}) => {
        await fetch(BACKEND_URL + "/authentication/passkeys/add", {
            method: "DELETE",
            headers: {
                authorization: "Bearer " + cookies.get("access_token")
            }
        })
    },
    delete: async ({fetch, cookies, request}) => {
        const data = await request.formData();
        const id = data.get("passkeyId")
        const response = await fetch(BACKEND_URL + `/authentication/passkeys/${id}`, {
            method: "DELETE",
            headers: {
                authorization: "Bearer " + cookies.get("access_token")
            }
        })
        if (!response.ok) {
            console.warn(await response.json())
        }
        return;
    }
} satisfies Actions