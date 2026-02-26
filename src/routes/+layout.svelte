<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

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

	:global(a.button) {
		color: black;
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
	}

	:global(input) {
		font-size: 16px;
	}
</style>