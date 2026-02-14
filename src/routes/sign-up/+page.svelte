<script lang="ts">

</script>

<svelte:head>
    <title>Sign Up</title>
</svelte:head>

<h1>Try the future</h1>

<form method="POST" class="main-container">
    <label for="usernameInput" hidden>E-mail address</label>
    <input type="text" placeholder="email@example.com" id="emailInput" autocomplete="email">
    <button class="button active" type="submit">Sign up</button>
</form>