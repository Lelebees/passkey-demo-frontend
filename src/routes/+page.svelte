<script lang="ts">
    import {onMount} from "svelte";

    async function isPasskeyAutofillAvailable(): Promise<boolean> {
        if (typeof window.PublicKeyCredential === 'undefined' || typeof window.PublicKeyCredential.isConditionalMediationAvailable !== 'function') {
            return false;
        }
        return await PublicKeyCredential.isConditionalMediationAvailable();

    }

    async function getAuthenticationOptions(): Promise<object> {
        return {
            challenge: 'a'
        }
    }

    async function verifyAutoFillResponse(credentials: Credential | null): Promise<object> {
        return {}
    }

    onMount(async () => {
        if (!await isPasskeyAutofillAvailable()) {
            return;
        }
        try {
            // Retrieve authentication options for `navigator.credentials.get()`
            // from your server.
            const authOptions = await getAuthenticationOptions();
            // This call to `navigator.credentials.get()` is "set and forget."
            // The Promise will only resolve if the user successfully interacts
            // with the browser's autofill UI to select a passkey.
            const webAuthnResponse = await navigator.credentials.get({
                mediation: "conditional",
                publicKey: {
                    ...authOptions,
                    // see note about userVerification below
                    userVerification: "preferred",
                }
            });
            // Send the response to your server for verification and
            // authenticate the user if the response is valid.
            await verifyAutoFillResponse(webAuthnResponse);
        } catch (err) {
            console.error('Error with conditional UI:', err);
        }
    });
</script>

<svelte:head>
    <title>Passkey Demo Login Page</title>
    <meta name="description" content="Passkey-only login page for a svelte demo app"/>
</svelte:head>

<h1>Welcome to the future of Authentication</h1>

<div class="main-container">
    <form method="POST">
        <label for="usernameInput" hidden>Username: </label>
        <input type="text" placeholder="username" id="usernameInput" autocomplete="username webauthn" hidden>
        <button class="button active" type="submit">Log in</button>
    </form>
    <a class="button" href="./sign-up">Sign up</a>
    <a href="./passkey-reset">Lost passkey?</a>
</div>

<style>

</style>