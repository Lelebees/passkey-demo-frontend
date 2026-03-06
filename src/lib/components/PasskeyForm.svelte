<script lang="ts">
    import type {PasskeyDto} from "$lib/types/PasskeyDto";
    import PasskeyCard from "$lib/components/PasskeyCard.svelte";

    let {passkeys = $bindable()}: { passkeys: PasskeyDto[] } = $props()
    let disableDelete = $state(false)
    if (passkeys.length === 1) {
        disableDelete = true
    }
</script>
<div class="form">
    <a href="./settings/add-passkey" class="button active">Add passkey</a>
    <div>
        {#each passkeys as passkey}
            <PasskeyCard {passkey} disabled={disableDelete}></PasskeyCard>
        {/each}
    </div>
</div>


<style>
    .form {
        display: flex;
        flex-direction: column;
        margin-bottom: 5px;
    }

    a {
        align-self: end;
    }
</style>