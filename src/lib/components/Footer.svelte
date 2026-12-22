<script lang="ts">
	import { CAIXA_URL, CORE_URL, ORG_URL } from '$lib/content/links';
	import { lang } from '$lib/i18n/lang.svelte';

	const m = $derived(lang.m.footer);
</script>

<footer>
	<div class="inner">
		<img src="/brand/logo-4before.webp" alt="4Before" width="600" height="149" />
		<p class="next">{m.next}</p>
		<ul class="links">
			<li><a href={ORG_URL} target="_blank" rel="noopener noreferrer">{m.org}<span class="sr-only">{` ${lang.m.newTab}`}</span></a></li>
			<li><a href={CORE_URL} target="_blank" rel="noopener noreferrer">BratzCORE<span class="sr-only">{` ${lang.m.newTab}`}</span></a></li>
			<li><a href={CAIXA_URL} target="_blank" rel="noopener noreferrer">BratzCAIXA<span class="sr-only">{` ${lang.m.newTab}`}</span></a></li>
			<li><a href="{CORE_URL}/blob/master/LICENSE" target="_blank" rel="noopener noreferrer">{m.license}<span class="sr-only">{` ${lang.m.newTab}`}</span></a></li>
		</ul>
	</div>
</footer>

<style>
	footer {
		padding: 3rem var(--gutter) 4rem;
		border-top: 1px solid var(--line);
		color: var(--muted);
	}

	.inner {
		display: grid;
		gap: 1.25rem;
	}

	img {
		width: 9rem;
		height: auto;
		/* A logo é cinza-escura; clareia para o fundo escuro. */
		filter: brightness(2.2);
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
		list-style: none;
	}

	a {
		color: var(--fg);
		text-underline-offset: 3px;
	}

	a:hover {
		color: var(--accent);
	}
</style>
