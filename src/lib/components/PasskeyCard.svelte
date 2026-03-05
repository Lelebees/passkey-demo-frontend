<script lang="ts">
    import type {PasskeyDto} from "$lib/types/PasskeyDto";
    import IconStack from "$lib/components/IconStack.svelte";
    import Time from "svelte-time";

    let {passkey = $bindable()}: { passkey: PasskeyDto } = $props()
</script>

<div class="main">
    <input type="checkbox" name="{passkey.id}"/>
    <IconStack bind:browser={passkey.browser} bind:platform={passkey.operatingSystem}/>
    <div class="text">
        <span class="titleSpan">{passkey.browser} on {passkey.operatingSystem}</span>
        <span>Registered: <Time timestamp={passkey.createdAt}/></span>
        <span class="keySpan">Id: {passkey.id}</span>
    </div>
</div>


<style>
    .main {
        display: flex;
        align-items: center;
        margin: auto;
        width: max(50vw, 350px);
        border: solid gray 1px;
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
        overflow-wrap: anywhere;
    }

    .titleSpan {
        font-size: 1.1em;
        font-weight: bold;
    }
</style>