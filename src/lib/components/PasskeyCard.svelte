<script lang="ts">
    import type {PasskeyDto} from "$lib/types/PasskeyDto";

    let {passkey}: { passkey: PasskeyDto } = $props()
</script>

<div class="main">
    <div class="icons">Icons</div>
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
        justify-content: center;
        margin: auto;
        width: 50vw;
        border: solid black 2px;
        border-radius: 5px;
        gap: 4%;
        padding: 5px;
    }

    .text {
        display: flex;
        flex-direction: column;
    }

    .icons {
        aspect-ratio: 1;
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