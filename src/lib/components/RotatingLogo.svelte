<!--
	Logo da 4Before com o texto girando em volta.
	Componente original (Rotating.svelte) criado por Rômulo Horn; aqui reescrito
	em Svelte 5, com tamanho fluido e respeitando prefers-reduced-motion.
-->
<script lang="ts">
	import { gsap } from 'gsap';
	import { prefersReducedMotion } from '$lib/motion';

	let { text, alt = '' }: { text: string; alt?: string } = $props();

	const uid = $props.id();
	const pathId = `logo-circle-${uid}`;
	// Circunferência do círculo de raio 200: o texto é espaçado para preenchê-lo.
	const CIRCUMFERENCE = 2 * Math.PI * 200;

	// Gira só o texto, dentro do SVG: a caixa do SVG não muda e não vaza da tela.
	let ring: SVGGElement;

	$effect(() => {
		if (prefersReducedMotion()) return;
		const spin = gsap.to(ring, {
			rotation: -360,
			svgOrigin: '250 250',
			duration: 28,
			repeat: -1,
			ease: 'none'
		});
		return () => spin.kill();
	});
</script>

<div class="logo">
	<img src="/brand/logo-4before-symbol.webp" {alt} width="512" height="512" />
	<svg viewBox="0 0 500 500" aria-hidden="true">
		<g bind:this={ring}>
			<path id={pathId} d="M50,250 a200,200 0 1,1 400,0 a200,200 0 1,1 -400,0" fill="none" />
			<text>
				<textPath href="#{pathId}" textLength={CIRCUMFERENCE - 6} lengthAdjust="spacing"
					>{text}</textPath
				>
			</text>
		</g>
	</svg>
</div>

<style>
	.logo {
		position: relative;
		/* quem usa o componente pode trocar o tamanho com --logo-size */
		width: var(--logo-size, min(80vw, 420px));
		aspect-ratio: 1;
	}

	img {
		position: absolute;
		inset: 10%;
		width: 80%;
		height: 80%;
	}

	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	/* Fonte fixa (carregada pela página): com a fonte do sistema, a largura do
	   texto muda de um computador para outro e as letras podiam se sobrepor. */
	text {
		fill: var(--fg);
		font-family: var(--font-title);
		font-size: 21px;
		font-weight: 700;
	}
</style>
