export function load({ cookies }) {

}

export const actions = {
    default: async ({cookies, request}) => {
        await fetch("http://localhost:8080/authentication/login", {
            method: "POST",
            headers: request.headers,
            body: request.body
        })
    }
}