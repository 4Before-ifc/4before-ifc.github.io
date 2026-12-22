<script lang="ts">
	import { lang } from '$lib/i18n/lang.svelte';

	const other = $derived(lang.current === 'en' ? 'pt' : 'en');
</script>

<button
	type="button"
	class="toggle"
	lang={other === 'pt' ? 'pt-BR' : 'en'}
	aria-label={lang.m.toggle.label}
	onclick={() => lang.set(other)}
>
	<span class="current" aria-hidden="true">{lang.current.toUpperCase()}</span>
	<span class="sep" aria-hidden="true">/</span>
	<span class="other" aria-hidden="true">{lang.m.toggle.switchTo}</span>
</button>

<style>
	.toggle {
		display: inline-flex;
		gap: 0.4rem;
		align-items: center;
		min-height: 44px;
		padding: 0.4rem 0.9rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: var(--bg-raised);
		color: var(--muted);
		font: 600 0.9rem/1 var(--font-body);
		letter-spacing: 0.06em;
		cursor: pointer;
		transition: border-color 0.2s;
	}

	.toggle:hover {
		border-color: var(--accent);
	}

	.current {
		color: var(--accent);
	}

	.other {
		color: var(--fg);
	}
</style>
