<script lang="ts">
    import type {PageProps} from './$types';

    const {data}: PageProps = $props()
</script>

<svelte:head>
    <title>Explanation | Passkey Demo</title>
</svelte:head>

<main>
    {#await data.user}
        <h1>Welcome!</h1>
    {:then user}
        <h1>Welcome {user.displayName}!</h1>
    {/await}
    <p>Okay, so, what just happened? Well, depending on which button you pressed, you either logged in, or registered
        with the server.
        We'll go over both, but let's start with the sign-up experience first.</p>
    <h2>Sign-up</h2>
    <p>After filling out your details in the form, once you pressed the sign-up button,
        the website sent a message to the server to start the registration process. The server received this request,
        and after doing some checks (like if the e-mail address is already taken), it responded with a challenge,
        and some information about what kind of passkey it expects your device to create (and fallback options if that
        is not possible.). </p>
    <p>
        Upon receiving this information, the website forwards it to your browser,
        which performs some checks (like checking if the answer's reported creator is actually the website) before
        asking your device if it has any authenticators,
        like Windows Hello or a password manager. If it can't find one,
        it will try a backup option like registering the passkey on your phone or on a Yubikey.
    </p>
    <p>Once a suitable authenticator has been found, the browser forwards the received passkey creation options and
        lets the authenticator create a passkey.
        The authenticator hands the browser back a public key and the now signed challenge, Which forwards it all the
        way back to the server.

        Upon receiving the created credential and the signed challenge, the server verifies the signature is correct
        with the received public key, then stores it.
        After that, it logs you in.
    </p>
    <h2>Login</h2>
    <p>The login flow is nearly identical, but there are some key differences. When you press the log in button, the
        server generates a challenge and some information about how it expects you to authenticate yourself (For
        example, if the authenticator should (or has to) ask you if you want to log in).
    </p>
    <p> Just like in the sign-up scenario, the browser looks for a valid authenticator and asks it to sign the challenge
        with the given options. The signed challenge is sent to the server alongside which passkey was used to sign the
        challenge (but not the passkey itself).
        The server looks up the passkey in the database and checks if the challenge was properly signed. If it is, the
        server logs you in.
    </p>
</main>

<style>
    main {
        padding: 1%;
    }
</style>