<script lang="ts">
	import { onMount } from 'svelte';
	import { lang } from '$lib/i18n/lang.svelte';
	import type { ScreenId } from '$lib/i18n/types';
	import { prefersReducedMotion, reveal } from '$lib/motion';

	const m = $derived(lang.m.how);
	const SCREENS: readonly ScreenId[] = ['login', 'caixa', 'clientes', 'produtos', 'financas'];

	let video: HTMLVideoElement;
	// O HTML pré-renderizado sai sem autoplay (vale também sem JavaScript). No
	// navegador, sem movimento reduzido, o vídeo toca sozinho. Os controles ficam
	// sempre: um vídeo em loop que toca sozinho precisa de um jeito de pausar.
	let autoplay = $state(false);

	// Visualizador das telas. Sem JavaScript, o link abre o arquivo da imagem.
	// Com JavaScript, abre num <dialog> modal: o X, o Esc ou um clique fora fecham.
	let viewer: HTMLDialogElement;
	let shown = $state<ScreenId | null>(null);
	let opener: HTMLElement | null = null;

	function openScreen(event: MouseEvent, id: ScreenId) {
		// Ctrl/Cmd/Shift/clique do meio continuam abrindo o arquivo em outra aba.
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		opener = event.currentTarget as HTMLElement;
		shown = id;
		viewer.showModal();
	}

	function onViewerClose() {
		shown = null;
		opener?.focus();
	}

	function onViewerClick(event: MouseEvent) {
		// O <dialog> ocupa a tela toda; clicar nele (e não na imagem) é clicar fora.
		if (event.target === viewer) viewer.close();
	}

	onMount(() => {
		if (prefersReducedMotion()) return;
		autoplay = true;
		video.play().catch(() => {
			// autoplay bloqueado pelo navegador: fica parado, com os controles
			autoplay = false;
		});
	});
</script>

<section class="section" aria-labelledby="how-title">
	<div class="inner">
		<h2 id="how-title" use:reveal>{m.title}</h2>
		<p class="lead" use:reveal>{m.intro}</p>

		<figure class="diagram" use:reveal>
			<figcaption class="sr-only">{m.diagramLabel}</figcaption>
			<div class="flow">
				<div class="node">
					<strong>{m.app.title}</strong>
					<span>{m.app.body}</span>
				</div>
				<div class="edge" aria-hidden="true"><span>{m.appToApi}</span></div>
				<div class="node accent">
					<strong>{m.api.title}</strong>
					<span>{m.api.body}</span>
				</div>
				<div class="edge" aria-hidden="true"><span>{m.apiToDb}</span></div>
				<div class="node">
					<strong>{m.db.title}</strong>
					<span>{m.db.body}</span>
				</div>
			</div>
		</figure>

		<figure class="demo" use:reveal>
			<video
				bind:this={video}
				{autoplay}
				controls
				muted
				loop
				playsinline
				preload="metadata"
				width="1280"
				height="800"
				poster="/media/bratz-demo-poster.webp"
			>
				<source src="/media/bratz-demo.webm" type="video/webm" />
				<source src="/media/bratz-demo.mp4" type="video/mp4" />
				{m.videoFallback}
			</video>
			<figcaption><strong>{m.videoTitle}.</strong> {m.videoCaption}</figcaption>
		</figure>

		<h3 id="gallery-title" use:reveal>{m.galleryTitle}</h3>
		<ul class="gallery" aria-labelledby="gallery-title">
			{#each SCREENS as id (id)}
				<li use:reveal>
					<figure>
						<a href="/media/screens/{id}.webp" onclick={(e) => openScreen(e, id)}>
							<img
								src="/media/screens/{id}.webp"
								alt={m.screens[id].alt}
								width="1280"
								height="800"
								loading="lazy"
							/>
						</a>
						<figcaption>{m.screens[id].caption}</figcaption>
					</figure>
				</li>
			{/each}
		</ul>
	</div>
</section>

<dialog
	bind:this={viewer}
	class="viewer"
	aria-labelledby="viewer-caption"
	onclose={onViewerClose}
	onclick={onViewerClick}
>
	<button type="button" class="close" aria-label={m.closeImage} onclick={() => viewer.close()}>
		<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
			<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" />
		</svg>
	</button>
	<figure>
		{#if shown}
			<img src="/media/screens/{shown}.webp" alt={m.screens[shown].alt} width="1280" height="800" />
		{/if}
		<figcaption id="viewer-caption">{shown ? m.screens[shown].caption : ''}</figcaption>
	</figure>
</dialog>

<style>
	.diagram {
		margin: 2.5rem 0;
	}

	.flow {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 0;
	}

	.node {
		display: grid;
		gap: 0.25rem;
		padding: 1rem 1.25rem;
		border: 1px solid var(--line);
		border-radius: 10px;
		background: var(--bg-raised);
	}

	.node strong {
		font-family: var(--font-title);
	}

	.node span {
		color: var(--muted);
		font-size: 0.95rem;
	}

	.node.accent {
		border-color: var(--accent);
	}

	.edge {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 3rem;
		color: var(--muted);
		font-size: 0.8rem;
		letter-spacing: 0.04em;
	}

	/* Linha com setas nas duas pontas: requisição e resposta. */
	.edge::before {
		content: '';
		position: absolute;
		top: 0.35rem;
		bottom: 0.35rem;
		left: 50%;
		border-left: 2px dashed var(--accent);
	}

	.edge span {
		position: relative;
		padding: 0.1rem 0.5rem;
		background: var(--bg);
	}

	@media (min-width: 760px) {
		.flow {
			flex-direction: row;
			align-items: center;
		}

		.node {
			flex: 1;
			align-self: stretch;
		}

		.edge {
			flex: 0 0 8.5rem;
			min-height: 0;
		}

		.edge::before {
			top: 50%;
			bottom: auto;
			left: 0.35rem;
			right: 0.35rem;
			border-left: 0;
			border-top: 2px dashed var(--accent);
		}
	}

	.demo {
		margin: 3rem 0;
	}

	.demo video {
		width: 100%;
		height: auto;
		border: 1px solid var(--line);
		border-radius: 10px;
		background: #000;
	}

	figcaption {
		margin-top: 0.75rem;
		color: var(--muted);
		font-size: 0.95rem;
	}

	h3 {
		margin-bottom: 1rem;
		font-size: 1.25rem;
	}

	.gallery {
		display: grid;
		gap: 1.25rem;
		list-style: none;
	}

	@media (min-width: 560px) {
		.gallery {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	/* Cinco telas: duas em cima e três embaixo. */
	@media (min-width: 900px) {
		.gallery {
			grid-template-columns: repeat(6, 1fr);
		}

		.gallery li {
			grid-column: span 2;
		}

		.gallery li:nth-child(-n + 2) {
			grid-column: span 3;
		}
	}

	.gallery a {
		display: block;
		border-radius: 8px;
	}

	.gallery img {
		width: 100%;
		height: auto;
		border: 1px solid var(--line);
		border-radius: 8px;
		transition: border-color 0.2s;
	}

	.gallery a:hover img {
		border-color: var(--accent);
	}

	.gallery a {
		cursor: zoom-in;
	}

	/* O <dialog> cobre a tela inteira; a figura fica no centro. */
	.viewer {
		width: 100%;
		max-width: none;
		height: 100%;
		max-height: none;
		padding: 4rem 0.5rem 1rem;
		border: 0;
		background: transparent;
		color: var(--fg);
	}

	.viewer[open] {
		display: grid;
		place-items: center;
	}

	.viewer::backdrop {
		background: rgb(0 0 0 / 0.94);
	}

	.viewer figure {
		max-width: min(100%, 1280px);
		margin: 0;
	}

	.viewer img {
		width: auto;
		max-width: 100%;
		height: auto;
		max-height: calc(100svh - 8rem);
		margin: 0 auto;
		border: 1px solid var(--line);
		border-radius: 8px;
	}

	.viewer figcaption {
		text-align: center;
	}

	.close {
		position: fixed;
		top: 1rem;
		right: 1rem;
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border: 1px solid var(--line);
		border-radius: 50%;
		background: var(--bg-raised);
		color: var(--fg);
		cursor: pointer;
	}

	.close:hover {
		border-color: var(--accent);
		color: var(--accent);
	}

	:global(html:has(.viewer[open])) {
		overflow: hidden;
	}
</style>
