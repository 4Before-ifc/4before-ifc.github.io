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
					<a class="button primary" href={CORE_URL} target="_blank" rel="noopener noreferrer">{m.coreRepo}<span class="sr-only">{` ${lang.m.newTab}`}</span></a>
					<a class="button" href={CAIXA_URL} target="_blank" rel="noopener noreferrer">{m.caixaRepo}<span class="sr-only">{` ${lang.m.newTab}`}</span></a>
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
		padding: 0.75rem var(--gutter) 3rem;
	}

	@media (min-width: 900px) {
		.hero {
			padding-top: 1.25rem;
		}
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

	/* No celular, a logo fica menor para a stack e os repositórios caberem na
	   primeira tela. */
	.grid {
		--logo-size: min(56vw, 24svh);
		flex: 1;
		display: grid;
		gap: 1rem;
		align-content: start;
		justify-items: center;
		max-width: var(--max);
		width: 100%;
		margin: 0 auto;
		padding-top: 0.5rem;
	}

	@media (min-width: 900px) {
		.grid {
			--logo-size: min(80vw, 420px);
			grid-template-columns: auto 1fr;
			align-content: center;
			align-items: center;
			justify-items: start;
			gap: 4rem;
			padding-top: 2rem;
		}
	}

	.copy {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		max-width: 36rem;
	}

	@media (min-width: 900px) {
		.copy {
			gap: 1rem;
		}
	}

	.eyebrow {
		color: var(--muted);
		font-size: 0.95rem;
	}

	h1 img {
		width: min(100%, 180px);
		height: auto;
	}

	@media (min-width: 900px) {
		h1 img {
			width: 280px;
		}
	}

	.tagline {
		font-family: var(--font-title);
		font-size: clamp(1.35rem, 1rem + 1.6vw, 2rem);
		line-height: 1.3;
	}

	.summary {
		color: var(--muted);
		font-size: 0.95rem;
	}

	@media (min-width: 900px) {
		.summary {
			font-size: 1rem;
		}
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
		padding: 0.2rem 0.7rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		font-size: 0.9rem;
	}

	.repos {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	/* No celular: rótulos só para leitores de tela e botões lado a lado. */
	@media (max-width: 899px) {
		.label {
			position: absolute;
			width: 1px;
			height: 1px;
			margin: -1px;
			overflow: hidden;
			clip: rect(0, 0, 0, 0);
			white-space: nowrap;
		}

		/* Os dois botões sempre na mesma linha, mesmo com uma fonte do sistema larga. */
		.repos {
			flex-wrap: nowrap;
		}

		.repos .button {
			flex: 1 1 0;
			justify-content: center;
			min-width: 0;
			padding: 0.5rem 0.4rem;
			font-size: 0.875rem;
			white-space: nowrap;
		}
	}

	@media (min-width: 900px) {
		.repos {
			gap: 0.75rem;
		}
	}
</style>
