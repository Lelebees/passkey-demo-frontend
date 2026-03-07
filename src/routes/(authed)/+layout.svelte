<script lang="ts">
    import NavigationBar from "$lib/components/Navigation/NavigationBar.svelte";

    let { children } = $props();
</script>

<NavigationBar/>

{@render children()}

<style>

</style>