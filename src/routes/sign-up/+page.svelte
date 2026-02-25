<script lang="ts">
    import {enhance} from "$app/forms"
    import type {PageProps} from "./$types";

    let {form}: PageProps = $props()
</script>

<svelte:head>
    <title>Sign Up</title>
</svelte:head>

<h1>Try the future</h1>

<form method="POST" class="main-container" use:enhance={() => {
    return async ({result}) => {
        if (result.type === 'success') {
            const pubKey = PublicKeyCredential.parseCreationOptionsFromJSON(JSON.parse(result.data.options))
            navigator.credentials.create({publicKey: pubKey})
                .then(credential => {console.log("Client successfully created credentials.")
                fetch("?/finish", {
                    method:"POST",
                    body: JSON.stringify(credential)
                })})
                .catch(error => {
                    console.warn("Caught exception while creating credentials, canceling operation.", error)
                    fetch("?/cancel", {
                    method: "POST",
                    body: JSON.stringify(error)
                })})
        }
    }
}} action="?/start">
    {#if form?.missing}<p>Email and display name are required.</p>{/if}
    <label for="emailInput" hidden>E-mail address</label>
    <input type="email" placeholder="email@example.com" id="emailInput" name="email" autocomplete="email"
           value={form?.email ?? ''}>
    <label for="displayNameInput" hidden>Display name</label>
    <input type="text" placeholder="What do we call you?" id="displayNameInput" name="displayName"
           value={form?.displayName ?? ''}>
    <button class="button active" type="submit">Sign up</button>
</form>