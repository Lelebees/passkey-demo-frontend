<script lang="ts">
    import type {PageProps} from './$types';

    const {data}: PageProps = $props()
</script>
{#await data.user}
    <h1>Welcome!</h1>
{:then user}
    <h1>Welcome {@html user.displayName}!</h1>
    <p>we hope you like it here</p>
{/await}