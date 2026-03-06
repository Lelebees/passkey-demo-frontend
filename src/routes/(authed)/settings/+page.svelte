<script lang="ts">
    import type {PageProps} from "./$types";
    import PasskeyForm from "$lib/components/PasskeyForm.svelte";

    const {data}: PageProps = $props()
</script>

<svelte:head>
    <title>Settings & Passkeys | Passkey Demo</title>
</svelte:head>

<main>
    <h1>Settings</h1>
    {#await data.user}
        <form>
            <label for="emailInput">E-mail address</label>
            <input id="emailInput" name="email" type="email" disabled>
            <label for="nameInput">Name</label>
            <input id="nameInput" name="displayName" type="text" disabled>
            <button type="submit" disabled class="button active">Save</button>
        </form>
    {:then user}
        <form method="POST" action="?/updateUser">
            <label for="emailInput">E-mail address</label>
            <input id="emailInput" name="email" type="email" value="{user.email}" required>
            <label for="nameInput">Name</label>
            <input id="nameInput" name="displayName" type="text" value="{user.displayName}" required>
            <button type="submit" class="button active">Save</button>
        </form>

        <h2>Passkeys</h2>

        <PasskeyForm passkeys={user.passkeys}/>
    {/await}
</main>


<style>

    main {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    form {
        display: flex;
        flex-direction: column;
        width: max(50%, 350px);
        margin: auto;
        gap: 5px;
    }

    form > button {
        align-self: flex-end;
        width: 25%;
    }
</style>