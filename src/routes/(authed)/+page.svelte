<script lang="ts">
    import type {PageProps} from './$types';

    const {data}: PageProps = $props()
</script>

<svelte:head>
    <title>Passkeys | Passkey Demo</title>
</svelte:head>

<main>
    {#await data.user}
        <h1>Welcome!</h1>
    {:then user}
        <h1>Welcome {user.displayName}!</h1>
        <p>we hope you like it here</p>
    {/await}
</main>