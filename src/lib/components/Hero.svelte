<script lang="ts">
	import { lang } from '$lib/i18n/lang.svelte';
	import { CAIXA_URL, CORE_URL, STACK } from '$lib/content/links';
	import LangToggle from './LangToggle.svelte';
	import RotatingLogo from './RotatingLogo.svelte';

	const m = $derived(lang.m.hero);
</script>

<header class="hero">
	<div class="bar">
		<span class="brand">4Before</span>
		<LangToggle />
	</div>

	<div class="grid">
		<div class="logo" data-intro>
			<RotatingLogo text={m.circleText} alt={m.logoAlt} />
		</div>

		<div class="copy">
			<p class="eyebrow" data-intro>{m.eyebrow}</p>
			<h1 data-intro>
				<img src="/brand/logo-bratz.webp" alt="" width="600" height="223" />
				<span class="sr-only">Bratz</span>
			</h1>
			<p class="tagline" data-intro>{m.tagline}</p>
			<p class="summary" data-intro>{m.summary}</p>

			<div data-intro>
				<h2 class="label">{m.stackLabel}</h2>
				<ul class="stack">
					{#each STACK as tech (tech)}
						<li>{tech}</li>
					{/each}
				</ul>
			</div>

			<div data-intro>
				<h2 class="label">{m.reposLabel}</h2>
				<div class="repos">
					<a class="button primary" href={CORE_URL}>{m.coreRepo}</a>
					<a class="button" href={CAIXA_URL}>{m.caixaRepo}</a>
				</div>
			</div>
		</div>
	</div>
</header>

<style>
	.hero {
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		padding: 1.25rem var(--gutter) 3rem;
	}

	.bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.brand {
		font-family: var(--font-title);
		font-weight: 700;
		letter-spacing: 0.02em;
	}

	.grid {
		flex: 1;
		display: grid;
		gap: 2.5rem;
		align-items: center;
		justify-items: center;
		max-width: var(--max);
		width: 100%;
		margin: 0 auto;
		padding-top: 2rem;
	}

	@media (min-width: 900px) {
		.grid {
			grid-template-columns: auto 1fr;
			justify-items: start;
			gap: 4rem;
		}
	}

	.copy {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: 36rem;
	}

	.eyebrow {
		color: var(--muted);
		font-size: 0.95rem;
	}

	h1 img {
		width: min(100%, 280px);
		height: auto;
	}

	.tagline {
		font-family: var(--font-title);
		font-size: clamp(1.35rem, 1rem + 1.6vw, 2rem);
		line-height: 1.3;
	}

	.summary {
		color: var(--muted);
	}

	.label {
		margin-bottom: 0.5rem;
		color: var(--muted);
		font-family: var(--font-body);
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		list-style: none;
	}

	.stack li {
		padding: 0.25rem 0.75rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		font-size: 0.9rem;
	}

	.repos {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
</style>
