<script lang="ts">
    import type {PasskeyDto} from "$lib/types/PasskeyDto";
    import PasskeyCard from "$lib/components/PasskeyCard.svelte";

    let {passkeys = $bindable()}: { passkeys: PasskeyDto[] } = $props()
</script>

<form>
    <div class="controls">
        <button type="submit"><i class="fa fa-trash" style="color: white;"></i> Delete</button>
        <a href="./settings/add-passkey">Add passkey</a>
    </div>
    <div>
        {#each passkeys as passkey}
            <PasskeyCard {passkey}></PasskeyCard>
        {/each}
    </div>
</form>


<style>
    .controls {
        display: flex;
        justify-content: space-between;
        margin-bottom: 5px;
    }


    button {
        font-size: 1em;
        color: white;
        border: solid darkred 1px;
        border-radius: 5px;
        background-color: firebrick;
    }

    button:hover {
        background-color: darkred;
        cursor: pointer;
    }
</style>