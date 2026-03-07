<script lang="ts">
    import type {PasskeyDto} from "$lib/types/PasskeyDto";
    import PasskeyCard from "$lib/components/PasskeyCard.svelte";

    let {passkeys = $bindable()}: { passkeys: PasskeyDto[] } = $props()
    let disableDelete = $state(false)
    if (passkeys.length === 1) {
        disableDelete = true
    }
</script>

    <div>
        {#each passkeys as passkey (passkey.id)}
            <PasskeyCard {passkey} disabled={disableDelete}/>
        {/each}
    </div>


<style>
    div {
        gap: 5px;
    }
</style>