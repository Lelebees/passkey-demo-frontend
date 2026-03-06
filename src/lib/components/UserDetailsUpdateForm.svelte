<script lang="ts">
    import type {UserDto} from "$lib/types/UserDto";

    let {user = $bindable()}: { user: UserDto | undefined } = $props()
    let disabled = !user
</script>

<form method="POST" action="?/updateUser">
    <label for="emailInput">E-mail address</label>
    <input id="emailInput" name="email" type="email" value="{user?.email ?? '' }" required {disabled}>
    <label for="nameInput">Name</label>
    <input id="nameInput" name="displayName" type="text" value="{user?.displayName ?? ''}" required {disabled}>
    <button type="submit" class="button active" {disabled}>Save</button>
</form>

<style>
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