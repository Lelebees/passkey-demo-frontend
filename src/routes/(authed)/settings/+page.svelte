<script lang="ts">

    import PasskeyCard from "$lib/components/PasskeyCard.svelte";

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
            <button type="submit" disabled>Save</button>
        </form>
    {:then user}
        <form method="POST" action="?/updateUser">
            <label for="emailInput">E-mail address</label>
            <input id="emailInput" name="email" type="email" value="{user.email}" required>
            <label for="nameInput">Name</label>
            <input id="nameInput" name="displayName" type="text" value="{user.displayName}" required>
            <button type="submit">Save</button>
        </form>

        <h2>Passkeys</h2>

        <div class="passkeys">
            {#each user.passkeys as passkey}
                <PasskeyCard passkey={passkey}></PasskeyCard>
            {/each}
        </div>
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

    .passkeys {
        margin: 5px;
    }
</style>