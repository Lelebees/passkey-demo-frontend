<script lang="ts">
    import {type ActionResult} from "@sveltejs/kit";
    import {enhance} from "$app/forms"
    import {goto} from "$app/navigation";

    let {hide = $bindable()}: { hide: Function } = $props()

    async function createCredentials(result: ActionResult) {
        if (result.type !== 'success') {
            return;
        }
        const pubKey = PublicKeyCredential.parseCreationOptionsFromJSON(JSON.parse(result.data.options))
        const credential = await navigator.credentials.create({publicKey: pubKey})
            .catch(error => {
                console.warn("Caught exception while creating credentials, canceling operation.", error)
                fetch("/settings/add-passkey?/cancel", {
                    method: "POST",
                    body: JSON.stringify(error)
                })
            })
        if (credential) {
            console.log("Client successfully created credentials.")
            fetch("/settings/add-passkey?/finish", {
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
<!--TODO: fix focus escape using tab going out of element-->
<svelte:window onkeyup={(event) => { event.key === "Escape" && hide()}}/>
<div onclick={() => hide()}>
    <form method="POST" use:enhance={() => {return async ({result}) => createCredentials(result)}}
          action="/settings/add-passkey?/start" onclick={(event) => {event.stopPropagation()}}>
        <h2>Add a new Passkey</h2>
        <label for="hintsInput">Where do you want to store the passkey?</label>
        <select id="hintsInput" name="hints">
            <option value="hybrid">On a different device</option>
            <option value="security-key">On a security key</option>
            <option value="client-device">On this device</option>
        </select>
        <button class="button active" type="submit">Add passkey</button>
    </form>
</div>

<style>

    div {
        position: fixed;
        width: 100vw;
        height: 100vh;
        background-color: #33333350;
        z-index: 999;
    }

    form {
        width: max(290px, 50%);
        margin: 25vh auto auto;
        display: flex;
        flex-direction: column;
        gap: 10px;
        background-color: white;
        border: solid gray 2px;
        border-radius: 5px;
        padding: 10px;
    }

    h2 {
        text-align: center;
    }

    select {
        font-size: 1em;
    }

    button {
        width: 50%;
        align-self: center;
    }
</style>