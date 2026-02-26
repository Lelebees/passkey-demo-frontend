export function isCookieValid(cookie: string | undefined): boolean {
    if (!cookie){
        return false;
    }
    if (cookie === "") {
        return false;
    }
    return cookie !== "undefined";
}