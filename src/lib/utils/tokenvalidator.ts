import type {Cookies} from "@sveltejs/kit";
import jwt from "jsonwebtoken";

export const seconds = 1000

export function isTokenValid(cookie: string | undefined): boolean {
    if (!cookie){
        return false;
    }
    if (cookie === "") {
        return false;
    }
    if (cookie === "undefined") {
        return false;
    }
    const payload = jwt.decode(cookie, {json: true})
    if (!payload || !payload.exp) {
        return false;
    }
    return payload.exp - new Date(Date.now()).getUTCSeconds() > 0;
}

export function setToken(cookies: Cookies, name: string, token: string, opts: import('cookie').CookieSerializeOptions & {
    path: string
}) {
    const payload = jwt.decode(token, {json: true})
    if (payload && payload.exp) {
        opts.expires = new Date(payload.exp * seconds)
    }
    opts.httpOnly = true
    opts.secure = true
    opts.sameSite = "strict"
    cookies.set(name, token, opts)
}