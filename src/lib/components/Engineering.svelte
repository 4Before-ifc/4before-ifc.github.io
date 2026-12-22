<script lang="ts">
	import { ENGINEERING } from '$lib/content/links';
	import { lang } from '$lib/i18n/lang.svelte';
	import { reveal } from '$lib/motion';

	const m = $derived(lang.m.engineering);
</script>

<section class="section" aria-labelledby="engineering-title">
	<div class="inner">
		<h2 id="engineering-title" use:reveal>{m.title}</h2>
		<p class="lead" use:reveal>{m.intro}</p>

		<ul class="grid">
			{#each ENGINEERING as { id, links } (id)}
				<li class="card" use:reveal>
					<h3>{m.items[id].title}</h3>
					<p>{m.items[id].body}</p>
					<p class="links">
						{#each links as link (link.href)}
							<a href={link.href} target="_blank" rel="noopener noreferrer">
								{links.length === 1 ? m.linkLabel : link.repo}<span class="sr-only">
									· {m.items[id].title}{` ${lang.m.newTab}`}</span
								>
							</a>
						{/each}
					</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
		gap: 1.25rem;
		margin-top: 2.5rem;
		list-style: none;
	}

	.card {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		padding: 1.5rem;
		border: 1px solid var(--line);
		border-radius: 10px;
		background: var(--bg-raised);
	}

	h3 {
		font-size: 1.1rem;
	}

	.card p {
		color: var(--muted);
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		margin-top: auto;
		padding-top: 0.5rem;
	}

	.links a {
		font-weight: 600;
		text-underline-offset: 3px;
	}

	.links a::after {
		content: ' →';
	}
</style>
