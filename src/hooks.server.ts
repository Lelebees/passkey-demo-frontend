import type {Handle} from "@sveltejs/kit";
import {redirect} from "@sveltejs/kit";
import {isCookieValid, setToken} from "$lib/utils/tokenvalidator";

const unprotectedURLs: string[] = ["/", "/sign-up", "/passkey-reset"];

export const handle: Handle = async ({event, resolve}) => {
    if (unprotectedURLs.includes(event.url.pathname.toString())) {
        return resolve(event);
    }
    const accessToken = event.cookies.get("access_token");
    if (isCookieValid(accessToken)) {
        return resolve(event)
    }
    const refreshToken = event.cookies.get("refresh_token")
    const destinationUrl = event.url.pathname + event.url.search;
    if (!isCookieValid(refreshToken)) {
        console.warn("refresh token invalid")
        redirect(303, `/?redirectTo=${destinationUrl}`);
    }
    const response = await fetch("http://localhost:8080/authentication/refresh", {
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
    console.warn("Error attempting to refresh access token: ", response.status, response.statusText)
    redirect(303, `/?redirectTo=${destinationUrl}`);
};
