<script lang="ts">
    import type {PasskeyDto} from "$lib/types/PasskeyDto";
    import IconStack from "$lib/components/IconStack.svelte";
    import Time from "svelte-time";
    import {enhance} from "$app/forms";

    let {passkey = $bindable(), disabled = $bindable()}: { passkey: PasskeyDto, disabled: boolean } = $props()
</script>

<form method="POST" action="/settings/passkeys?/delete" use:enhance>
    <IconStack bind:browser={passkey.browser} bind:platform={passkey.operatingSystem}/>
    <div>
        <span class="titleSpan">{passkey.browser} on {passkey.operatingSystem}</span>
        <span>Registered: <Time timestamp={passkey.createdAt}/></span>
        <span class="keySpan">Id: {passkey.id}</span>
    </div>
    <input name="passkeyId" value="{passkey.id}" hidden/>
    <button type="submit" aria-label="Delete Passkey" {disabled}><i class="fa fa-trash fa-2x"></i></button>
</form>


<style>
    form {
        display: flex;
        align-items: center;
        margin: auto;
        width: max(50vw, 350px);
        border: solid gray 1px;
        border-radius: 5px;
        gap: 4%;
        padding: 5px;
    }

    div {
        display: flex;
        flex-direction: column;
    }

    .keySpan {
        font-size: .75em;
        color: #333333;
        overflow-wrap: anywhere;
    }

    .titleSpan {
        font-size: 1.1em;
        font-weight: bold;
    }

    button > i {
        color: firebrick;
    }

    button:disabled > i {
        color: #c34141;
    }

    button {
        width: max(50px, 5%);
        aspect-ratio: 1;
        margin-left: auto;
    }

    button:hover {
        cursor: pointer;
    }

    button:disabled {
        cursor: not-allowed;
    }
</style>