import type {Handle} from "@sveltejs/kit";
import {redirect} from "@sveltejs/kit";
import {isCookieValid} from "$lib/utils/tokenvalidator";

const unprotectedURLs: string[] = ["/", "/sign-up"];

export const handle: Handle = async ({event, resolve}) => {
    if (unprotectedURLs.includes(event.url.pathname.toString())) {
        return resolve(event);
    }
    const accessToken = event.cookies.get("access_token");
    if (!isCookieValid(accessToken)) {
        const destinationUrl = event.url.pathname + event.url.search;
        redirect(303, `/?redirectTo=${destinationUrl}`);
    }
    return resolve(event);
};
