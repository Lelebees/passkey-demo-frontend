import type {Handle} from "@sveltejs/kit";
import {redirect} from "@sveltejs/kit";
import {isTokenValid, setToken} from "$lib/utils/tokenvalidator";
import {BACKEND_URL} from "$env/static/private";

const unprotectedURLs: string[] = ["/login", "/sign-up", "/passkey-reset"];

export const handle: Handle = async ({event, resolve}) => {
    if (unprotectedURLs.includes(event.url.pathname.toString())) {
        return resolve(event);
    }
    const accessToken = event.cookies.get("access_token");
    if (isTokenValid(accessToken)) {
        return resolve(event)
    }
    const refreshToken = event.cookies.get("refresh_token")
    const destinationUrl = event.url.pathname + event.url.search;
    const redirectLocation = event.url.pathname === "/" ? "/login" : `/login?redirectTo=${destinationUrl}`
    if (!isTokenValid(refreshToken)) {
        console.warn("refresh token invalid")
        redirect(303, redirectLocation);
    }
    const response = await fetch(BACKEND_URL + "/authentication/refresh", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(refreshToken)
    })
    if (response.ok) {
        setToken(event.cookies, "access_token", (await response.json()).accessToken, {path: "/"})
        return resolve(event)
    }
    if (response.status === 401) {
        event.cookies.delete("refresh_token", {path: "/"})
    }
    console.warn("Error attempting to refresh access token: ", response.status, response.statusText)
    redirect(303, redirectLocation);
};
