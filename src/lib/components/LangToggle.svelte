<script lang="ts">
	import { lang } from '$lib/i18n/lang.svelte';
	import { LANGS, type Lang } from '$lib/i18n/types';

	// Cada língua no próprio idioma; o código visível vem primeiro no nome acessível.
	const NAMES: Record<Lang, { code: string; name: string; htmlLang: string }> = {
		en: { code: 'EN', name: 'English', htmlLang: 'en' },
		pt: { code: 'PT', name: 'Português', htmlLang: 'pt-BR' }
	};
</script>

<div class="toggle" role="group" aria-label={lang.m.toggle.label}>
	{#each LANGS as l (l)}
		<button
			type="button"
			lang={NAMES[l].htmlLang}
			aria-pressed={lang.current === l}
			onclick={() => lang.set(l)}
		>
			{NAMES[l].code}<span class="sr-only"> {NAMES[l].name}</span>
		</button>
	{/each}
</div>

<style>
	.toggle {
		display: inline-flex;
		padding: 3px;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: var(--bg-raised);
	}

	button {
		min-width: 44px;
		min-height: 38px;
		padding: 0 0.75rem;
		border: 0;
		border-radius: 999px;
		background: transparent;
		color: var(--muted);
		font: 600 0.85rem/1 var(--font-body);
		letter-spacing: 0.06em;
		cursor: pointer;
		transition:
			background-color 0.2s,
			color 0.2s;
	}

	button:hover {
		color: var(--fg);
	}

	button[aria-pressed='true'] {
		background: var(--accent);
		color: var(--bg);
	}
</style>
