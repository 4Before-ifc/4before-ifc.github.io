<script lang="ts">
	import { lang } from '$lib/i18n/lang.svelte';
	import { reveal } from '$lib/motion';

	const m = $derived(lang.m.problem);
</script>

<section class="section" aria-labelledby="problem-title">
	<div class="inner">
		<h2 id="problem-title" use:reveal>{m.title}</h2>
		<div class="text">
			{#each m.paragraphs as paragraph, i (i)}
				<p use:reveal>{paragraph}</p>
			{/each}
		</div>
	</div>
</section>

<style>
	.text {
		display: grid;
		gap: 1.25rem;
		max-width: 44rem;
		font-size: 1.1rem;
	}

	.text p:last-child {
		color: var(--accent);
	}
</style>
