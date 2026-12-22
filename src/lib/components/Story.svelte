<script lang="ts">
	import { lang } from '$lib/i18n/lang.svelte';
	import type { StoryId } from '$lib/i18n/types';
	import { reveal } from '$lib/motion';

	const m = $derived(lang.m.story);
	const EVENTS: readonly StoryId[] = ['vision', 'wireframe', 'firstVersion', 'restart'];
</script>

<section class="section" aria-labelledby="story-title">
	<div class="inner">
		<h2 id="story-title" use:reveal>{m.title}</h2>
		<p class="lead" use:reveal>{m.intro}</p>

		<ol class="timeline">
			{#each EVENTS as id (id)}
				<li use:reveal>
					<p class="date">{m.events[id].date}</p>
					<h3>{m.events[id].title}</h3>
					<p class="body">{m.events[id].body}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.timeline {
		display: grid;
		gap: 2rem;
		margin-top: 2.5rem;
		padding-left: 1.75rem;
		border-left: 2px solid var(--line);
		list-style: none;
	}

	li {
		position: relative;
	}

	/* Ponto amarelo sobre a linha. */
	li::before {
		content: '';
		position: absolute;
		top: 0.35rem;
		left: calc(-1.75rem - 7px);
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: var(--accent);
	}

	li:last-child::before {
		box-shadow: 0 0 0 5px rgb(235 187 54 / 0.25);
	}

	.date {
		color: var(--accent);
		font-size: 0.85rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	h3 {
		margin: 0.2rem 0 0.35rem;
		font-size: 1.2rem;
	}

	.body {
		max-width: 40rem;
		color: var(--muted);
	}

	@media (min-width: 900px) {
		.timeline {
			grid-template-columns: repeat(4, 1fr);
			gap: 1.5rem;
			padding: 1.75rem 0 0;
			border-left: 0;
			border-top: 2px solid var(--line);
		}

		li::before {
			top: calc(-1.75rem - 7px);
			left: 0;
		}
	}
</style>
