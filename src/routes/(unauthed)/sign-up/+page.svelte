<script lang="ts">
    import {enhance} from "$app/forms"
    import type {PageProps} from "./$types";
    import {type ActionResult, redirect} from "@sveltejs/kit";
    import {goto} from "$app/navigation";

    let {form}: PageProps = $props()

    async function createCredentials(result: ActionResult) {
        if (result.type !== 'success') {
            return;
        }
        const pubKey = PublicKeyCredential.parseCreationOptionsFromJSON(JSON.parse(result.data.options))
        const credential = await navigator.credentials.create({publicKey: pubKey})
            .catch(error => {
                console.warn("Caught exception while creating credentials, canceling operation.", error)
                fetch("?/cancel", {
                    method: "POST",
                    body: JSON.stringify(error)
                })
            })
        if (credential) {
            console.log("Client successfully created credentials.")
            fetch("?/finish", {
                method: "POST",
                body: JSON.stringify(credential)
            }).then(response => {
                if (response.ok) {
                    redirect(303, "/")
                    window.location.reload()
                }
            })
        }
    }
</script>

<svelte:head>
    <title>Sign Up | Passkey Demo</title>
</svelte:head>

<h1>Try the future</h1>

<form method="POST" class="main-container" use:enhance={() => {return async ({result}) => createCredentials(result)}}
      action="?/start">
    {#if form?.missing}<p>Email and display name are required.</p>{/if}
    {#if form?.success === false}<p>error occurred during validation</p>{/if}
    <label for="emailInput" hidden>E-mail address</label>
    <input type="email" placeholder="email@example.com" id="emailInput" name="email" autocomplete="email"
           value={form?.email ?? ''}>
    <label for="displayNameInput" hidden>Display name</label>
    <input type="text" placeholder="What do we call you?" id="displayNameInput" name="displayName"
           value={form?.displayName ?? ''}>
    <button class="button active" type="submit">Sign up</button>
    <p>Have an account? <a href="/">Sign in</a> instead.</p>
</form>