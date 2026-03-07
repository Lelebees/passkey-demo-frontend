<script lang="ts">
    import type {PageProps} from "./$types";
    import PasskeyList from "$lib/components/PasskeyList.svelte";
    import UserDetailsUpdateForm from "$lib/components/UserDetailsUpdateForm.svelte";
    import AddPasskeyForm from "$lib/components/AddPasskeyForm.svelte";

    const {data}: PageProps = $props()
    let dialogHidden: boolean = $state(true)

    function hide() {
        dialogHidden = true;
    }
</script>

<svelte:head>
    <title>Settings & Passkeys | Passkey Demo</title>
</svelte:head>

<main>
    <h1>Settings</h1>
    {#await data.user}
        <UserDetailsUpdateForm user={undefined}/>

        <h2>Passkeys</h2>
    {:then user}
        <UserDetailsUpdateForm {user}/>

        <h2>Passkeys</h2>
        <div>
            <button class="button active" onclick={() => dialogHidden = false}>Add passkey</button>
            <PasskeyList passkeys={user.passkeys}/>
        </div>
        {#if !dialogHidden}
            <AddPasskeyForm {hide}/>
        {/if}
    {/await}
</main>


<style>

    main {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    div {
        display: flex;
        flex-direction: column;
        margin-bottom: 5px;
        gap: 5px;
    }

    button {
        align-self: end;
    }
</style>