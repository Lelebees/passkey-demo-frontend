import type {Cookies} from "@sveltejs/kit";
import jwt from "jsonwebtoken";

export function isCookieValid(cookie: string | undefined): boolean {
    if (!cookie){
        return false;
    }
    if (cookie === "") {
        return false;
    }
    return cookie !== "undefined";
}

export function setToken(cookies: Cookies, name: string, token: string, opts: import('cookie').CookieSerializeOptions & {
    path: string
}) {
    const payload = jwt.decode(token, {json: true})
    if (payload && payload.exp) {
        opts.maxAge = ((payload.exp * 10000) - Date.now()) / 1000
    }
    opts.httpOnly = true
    opts.secure = true
    opts.sameSite = true
    cookies.set(name, token, opts)
}