<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import Footer from "$lib/components/Footer.svelte";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

<Footer/>

<style>
	:global(.main-container) {
		margin: auto;
		width: max(200px, 30%);
		padding: 30px;
		border: darkgrey solid 3px;
		border-radius: 5px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 20px;
		background: white;
	}

	:global(h1) {
		text-align: center;
	}

	:global(.button) {
		font-size: 16px;
		min-width: 100px;
		width: max(min-content, 6vw);
		min-height: 45px;
		height: max(min-content, 1vh);
		border-radius: 5px;
		border: darkgrey solid 3px;
		text-align: center;
	}

	:global(.button:hover) {
		background: lightgray;
		cursor: pointer;
	}

	:global(a) {
		color: black;
	}

	:global(a:hover) {
		color: gray;
	}

	:global(a[href^='http']::after) {
		content: "\200b"/" (external)";
		mask-image: url("$lib/assets/arrow-up-right-from-square.svg");
		mask-size: cover;
		display: inline-block;
		width: 0.75em;
		height: 0.75em;
		margin-left: 0.25em;
		vertical-align: text-top;
		background-color: currentColor;
	}

	:global(a.button) {
		text-decoration: none;
		line-height: max(40px, 1vh);
	}

	:global(.active) {
		background: green;
		border-color: forestgreen;
		color: white;
	}

	:global(.active:hover) {
		background: darkgreen;
		color: white;
	}

	:global(.button:disabled) {
		cursor: not-allowed;
	}

	:global(input) {
		font-size: 16px;
	}

	:global(main) {
		margin-bottom: 50px;
	}
</style>