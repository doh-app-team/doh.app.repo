<script lang="ts">
	let count = $state(0);
</script>

<svelte:head>
	<title>Doh App</title>
</svelte:head>

<main>
	<h1>Doh App</h1>
	<p>SvelteKit is up and running. Edit <code>src/routes/+page.svelte</code> to get started.</p>

	<button onclick={() => (count += 1)}>
		clicked {count}
		{count === 1 ? 'time' : 'times'}
	</button>
</main>

<style>
	main {
		max-width: 640px;
		margin: 4rem auto;
		padding: 0 1.5rem;
		text-align: center;
	}

	button {
		font-size: 1rem;
		padding: 0.5rem 1rem;
		border-radius: 0.5rem;
		border: 1px solid #ccc;
		cursor: pointer;
	}
</style>
