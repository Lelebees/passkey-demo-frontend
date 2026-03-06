import type {Actions} from "./$types"
import {fail, redirect} from "@sveltejs/kit";
import {setToken} from "$lib/utils/tokenvalidator";
import {BACKEND_URL} from "$env/static/private";

export function load({cookies}) {

}

export const actions = {
    start: async ({cookies, request, fetch}) => {
        const data = await request.formData();
        const email = data.get("email")
        const displayName = data.get("displayName")
        if (!email || !displayName) {
            return fail(400, {email, displayName, missing: true})
        }
        const response = await fetch(BACKEND_URL + "/authentication/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "email": email,
                "displayName": displayName
            })
        })
        if (!response.ok) {
            console.warn(await response.json())
            return fail(response.status, {email, displayName})
        }
        const body = await response.json()
        cookies.set("session", body.sessionId, {path: "/"})
        return {success: true, options: JSON.stringify(body.options)}
    },

    finish: async ({cookies, request, fetch}) => {
        const sessionId = cookies.get("session")
        if (!sessionId) {
            return fail(401, {no_session: true})
        }
        const data = await request.json()
        if (!data) {
            return fail(400, {missing: true})
        }
        const response = await fetch(BACKEND_URL + "/authentication/register", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "session": sessionId,
                "User-Agent": request.headers.get("User-Agent") ?? "svelte on node. client User-Agent not found"
            },
            body: JSON.stringify(data)
        })

        if (!response.ok) {
            console.warn(response.status + ": " + response.statusText.toString() + ". " + await response.json())
            return fail(response.status)
        }
        const body = await response.json()
        setToken(cookies, "access_token", body.accessToken, {path: "/"})
        setToken(cookies, "refresh_token", body.refreshToken, {path: "/"})
        cookies.delete("session", {path: "/"})
        return redirect(303, "/home") //This doesnt work because the action isn't being called as a form action
    },
    cancel: async ({cookies, fetch}) => {
        const sessionId = cookies.get("session")
        if (!sessionId || sessionId === "undefined") {
            console.warn("no session token was submitted to the endpoint!")
            return fail(401, {no_session: true})
        }
        const response = await fetch(BACKEND_URL + "/authentication/register", {
            method: "DELETE",
            headers: {
                "session": sessionId
            }
        })
        if (response.ok) {
            cookies.delete("session", {path: "/"})
            return
        }
    }
} satisfies Actions