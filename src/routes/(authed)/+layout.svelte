<script lang="ts">
    let { children } = $props();
</script>

<nav>
    <form method="POST" action="/sign-out"><button type="submit">Sign out</button></form>
</nav>

{@render children()}

<style>

</style>