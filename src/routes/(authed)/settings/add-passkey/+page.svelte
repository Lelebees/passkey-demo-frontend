<script lang="ts">
    import {type ActionResult} from "@sveltejs/kit";
    import {enhance} from "$app/forms"
    import {goto} from "$app/navigation";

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
                    goto("/settings")
                    window.location.reload()
                }
            })
        }
    }
</script>

<svelte:head>
    <title>Add Passkey | Passkey Demo</title>
</svelte:head>

<main>
    <h1>Add a new Passkey</h1>

    <form method="POST" use:enhance={() => {return async ({result}) => createCredentials(result)}}
          action="?/start">
        <label for="hintsInput">Where do you want to store the passkey?</label>
        <select id="hintsInput">
            <option value="hybrid">On a different device</option>
            <option value="security-key">On a security key</option>
            <option value="client-device">On this device</option>
        </select>
        <button class="button active" type="submit">Add passkey</button>
    </form>
</main>

<style>
    main {
        margin: auto;
    }

    form {
        width: 50%;
        margin: auto;
        display: flex;
        flex-direction: column;
    }
</style>