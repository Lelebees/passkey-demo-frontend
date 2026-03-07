<script lang="ts">
    import {page} from "$app/state";

    export let href: string | "/";
    export let text: string | "Home";
</script>

<a {href} class:selected={page.url.pathname === href}>{text}</a>

<style>
    a {
        font-size: medium;
        padding: 10px 20px;
        background-color: #ffffff;
        border: none;
        height: max-content;
        align-self: flex-end;
        text-decoration-line: none;
    }

    a.selected {
        border-bottom: var(--theme-main) solid 3px;
    }

    a:visited {
        color: var(--theme-contrast);
    }

    a:hover, a:focus {
        background-color: #f2f2f2;
        border-bottom: var(--theme-tertiary) solid 3px;
    }
</style>
