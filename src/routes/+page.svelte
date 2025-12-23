<script lang="ts">
    import {onMount} from "svelte";

    async function isPasskeyAutofillAvailable(): Promise<boolean> {
        if ((typeof window.PublicKeyCredential !== 'undefined'
            && typeof window.PublicKeyCredential.isConditionalMediationAvailable === 'function')) {
            return await PublicKeyCredential.isConditionalMediationAvailable();
        }
        return false;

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

<h1>Welcome to Lele's passkey demo!</h1>
<form method="POST">
    <label for="usernameInput">Username: </label>
    <input type="text" placeholder="username" id="usernameInput" autocomplete="username webauthn">
    <button type="submit">Sign in with passkey</button>
</form>
<a href="./sign-up">Sign up</a>