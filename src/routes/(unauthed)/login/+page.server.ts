import type {Actions} from "./$types"
import {fail, redirect} from "@sveltejs/kit";
import {isTokenValid, setToken} from "$lib/utils/tokenvalidator";
import {BACKEND_URL} from "$env/static/private";

export async function load({cookies, url}) {
    const redirectTo = url.searchParams.get("redirectTo");
    const accessToken = cookies.get("access_token");
    if (isTokenValid(accessToken)) {
        if (redirectTo) {
            redirect(303, `/${redirectTo.slice(1)}`);
        }
        redirect(303, "/");
    }
}

export const actions = {
    start: async ({cookies, fetch}) => {
        const response = await fetch(BACKEND_URL + "/authentication/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
        })
        if (!response.ok) {
            console.warn(await response.json())
            return fail(response.status)
        }
        const body = await response.json()
        cookies.set("session", body.session, {path: "/", maxAge: 900})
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
        const response = await fetch(BACKEND_URL + "/authentication/login", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "session": sessionId,
                "User-Agent": request.headers.get("User-Agent") ?? "svelte on node. client User-Agent not found"
            },
            body: JSON.stringify(data)
        })

        if (!response.ok) {
            console.warn(response.status + ": " + response.statusText.toString() + ". " + JSON.stringify(await response.json()))
            return fail(401)
        }
        const body = await response.json()
        setToken(cookies, "access_token", body.accessToken, {path: "/"})
        setToken(cookies, "refresh_token", body.refreshToken, {path: "/"})
        cookies.delete("session", {path: "/"})
        return redirect(303, "/")
    },
    cancel: async ({cookies, fetch}) => {
        const sessionId = cookies.get("session")
        if (!sessionId || sessionId === "undefined") {
            console.warn("no session token was submitted to the endpoint!")
            return fail(401, {no_session: true})
        }
        const response = await fetch(BACKEND_URL + "/authentication/login", {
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