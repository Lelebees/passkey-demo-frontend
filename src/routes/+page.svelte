<script lang="ts">
    import {enhance} from "$app/forms"
    import type {PageProps} from "./$types";
    import type {ActionResult} from "@sveltejs/kit";

    let {form}: PageProps = $props()

    function getCredentials(result: ActionResult) {
        if (result.type !== 'success') {
            return;
        }
        const pubKey = PublicKeyCredential.parseRequestOptionsFromJSON(JSON.parse(result.data.options))
        navigator.credentials.get({publicKey: pubKey})
            .then(credential => {
                console.log("Client successfully picked credentials.")
                fetch("?/finish", {
                    method: "POST",
                    body: JSON.stringify(credential)
                })
            })
            .catch(error => {
                console.warn("Caught exception while picking credentials, canceling operation.", error)
                fetch("?/cancel", {
                    method: "POST",
                    body: JSON.stringify(error)
                })
            })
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