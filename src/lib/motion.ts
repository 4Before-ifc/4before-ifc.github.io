import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const browser = typeof window !== 'undefined';
let registered = false;

function ensurePlugins(): void {
	if (registered || !browser) return;
	gsap.registerPlugin(ScrollTrigger);
	// Imagens e vídeo mudam a altura da página depois de carregar.
	window.addEventListener('load', () => ScrollTrigger.refresh());
	registered = true;
}

export function prefersReducedMotion(): boolean {
	return browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Ação Svelte (`use:reveal`): o elemento sobe e aparece quando entra na tela. */
export function reveal(node: HTMLElement) {
	if (prefersReducedMotion()) return;
	ensurePlugins();
	const tween = gsap.from(node, {
		opacity: 0,
		y: 40,
		duration: 0.8,
		ease: 'power2.out',
		scrollTrigger: { trigger: node, start: 'top 88%', once: true }
	});
	return {
		destroy() {
			tween.scrollTrigger?.kill();
			tween.kill();
		}
	};
}

/**
 * Mostra a página depois que a língua foi decidida e anima a entrada do topo
 * (elementos com `data-intro`). Se a trava de 2 s do app.html já mostrou a
 * página, não anima de novo.
 */
export function startIntro(): void {
	const root = document.documentElement;
	const pending = root.classList.contains('js-pending');
	root.classList.remove('js-pending');
	if (!pending || prefersReducedMotion()) return;
	gsap.from('[data-intro]', {
		opacity: 0,
		y: 24,
		duration: 0.7,
		stagger: 0.08,
		ease: 'power2.out',
		clearProps: 'opacity,transform'
	});
}
