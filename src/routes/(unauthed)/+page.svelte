<script lang="ts">
    import {enhance} from "$app/forms"
    import type {PageProps} from "./$types";
    import {type ActionResult, redirect} from "@sveltejs/kit";
    import {goto} from "$app/navigation";

    let {form}: PageProps = $props()

    async function getCredentials(result: ActionResult) {
        if (result.type !== 'success') {
            return;
        }
        const pubKey = PublicKeyCredential.parseRequestOptionsFromJSON(JSON.parse(result.data.options))
        const credential = await navigator.credentials.get({publicKey: pubKey})
            .catch(error => {
                console.warn("Caught exception while picking credentials, canceling operation.", error)
                fetch("?/cancel", {
                    method: "POST",
                    body: JSON.stringify(error)
                })
            })
        if (credential) {
            console.log("Client successfully picked credentials.")
            fetch("?/finish", {
                method: "POST",
                body: JSON.stringify(credential)
            }).then(response => {
                if (response.ok) {
                    window.location.reload()
                }
            })
        }
    }
</script>

<svelte:head>
    <title>Passkey Demo Login Page</title>
    <meta name="description" content="Passkey-only login page for a svelte demo app"/>
</svelte:head>

<h1>Welcome to the future of Authentication</h1>

<div class="main-container">
    <form method="POST" use:enhance={() => {return async ({result}) => getCredentials(result)}} action="?/start">
        <button class="button active" type="submit">Log in</button>
    </form>
    <a class="button" href="./sign-up">Sign up</a>
    <a href="./passkey-reset">Lost passkey?</a>
</div>

<style>

</style>