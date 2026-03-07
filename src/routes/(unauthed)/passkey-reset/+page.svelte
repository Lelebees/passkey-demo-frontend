<script lang="ts">
</script>

<svelte:head>
    <title>Reset Passkey | Passkey Demo</title>
</svelte:head>

<h1>Recover Account</h1>

<form method="POST" class="main-container">
    <label for="emailInput" hidden>E-mail address</label>
    <input type="text" placeholder="email@example.com" id="emailInput" autocomplete="email">
    <button class="button active" type="submit">Send Recovery Email</button>
    <p>Found your passkey? <a href="/login">Sign in</a> instead.</p>
</form>