<script lang="ts">
    import type {PasskeyDto} from "$lib/types/PasskeyDto";
    import IconStack from "$lib/components/IconStack.svelte";

    let {passkey}: { passkey: PasskeyDto } = $props()
</script>

<div class="main">
    <div style="align-content: center">
        <IconStack bind:browser={passkey.browser} bind:platform={passkey.operatingSystem}/>
    </div>
    <div class="text">
        <span class="titleSpan">{passkey.browser} on {passkey.operatingSystem}</span>
        <span>Registered: {passkey.createdAt}</span>
        <span class="keySpan">Id: {passkey.id}</span>
    </div>
    <button>Delete</button>
</div>


<style>
    .main {
        display: flex;
        justify-content: space-between;
        margin: auto;
        width: max(50vw, 350px);
        border: solid black 2px;
        border-radius: 5px;
        gap: 4%;
        padding: 5px;
    }

    .text {
        display: flex;
        flex-direction: column;
    }

    .keySpan {
        font-size: .75em;
        color: #333333;
    }

    .titleSpan {
        font-size: 1.1em;
        font-weight: bold;
    }
</style>