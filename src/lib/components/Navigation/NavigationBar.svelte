<script>
    import NavigationLink from "$lib/components/Navigation/NavigationLink.svelte";
</script>

<nav>
    <NavigationLink href="/" text="Explanation"/>
    <NavigationLink href="/settings" text="Settings"/>
    <form method="POST" action="/sign-out">
        <button type="submit"><i class="fa fa-sign-out-alt"></i> Sign out</button>
    </form>
</nav>

<style>
    nav {
        top: 0;
        width: 100vw;
        display: flex;
        justify-content: end;
        gap: 1vw;
        background-color: white;
    }

    button {
        font-family: sans-serif;
        font-size: medium;
        padding: 10px 20px;
        background-color: #ffffff;
        border: none;
        height: max-content;
        align-self: flex-end;
        text-decoration-line: none;
    }

    button:hover, button:focus {
        background-color: #f2f2f2;
        border-bottom: var(--theme-tertiary) solid 3px;
    }

    button:hover {
        cursor: pointer;
    }
</style>