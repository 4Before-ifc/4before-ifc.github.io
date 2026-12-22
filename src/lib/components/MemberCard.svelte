<script lang="ts">
	import type { Member } from '$lib/content/team';
	import { lang } from '$lib/i18n/lang.svelte';

	let {
		member,
		role,
		did,
		githubLabel
	}: { member: Member; role: string; did: string; githubLabel: string } = $props();

	// Avatar do GitHub; sem GitHub ou se a imagem falhar, mostra as iniciais.
	let failed = $state(false);
	const initials = $derived(
		member.name
			.split(' ')
			.filter((_, i, all) => i === 0 || i === all.length - 1)
			.map((part) => part[0])
			.join('')
	);
</script>

<article class="card">
	{#if member.github && !failed}
		<img
			class="avatar"
			src="https://github.com/{member.github}.png?size=160"
			alt=""
			width="80"
			height="80"
			loading="lazy"
			onerror={() => (failed = true)}
		/>
	{:else}
		<span class="avatar initials" aria-hidden="true">{initials}</span>
	{/if}

	<div class="body">
		<h3>{member.name}</h3>
		<p class="role">{role}</p>
		<p class="did">{did}</p>
		{#if member.github}
			<a href="https://github.com/{member.github}" target="_blank" rel="noopener noreferrer">
				<span class="sr-only">{githubLabel} {member.name}: </span>@{member.github}<span class="sr-only">{` ${lang.m.newTab}`}</span>
			</a>
		{/if}
	</div>
</article>

<style>
	.card {
		display: flex;
		gap: 1.1rem;
		height: 100%;
		padding: 1.5rem;
		border: 1px solid var(--line);
		border-radius: 10px;
		background: var(--bg-raised);
	}

	.avatar {
		flex: none;
		width: 4rem;
		height: 4rem;
		border-radius: 50%;
		background: var(--line);
	}

	.initials {
		display: grid;
		place-items: center;
		background: var(--accent);
		color: var(--bg);
		font-family: var(--font-title);
		font-weight: 700;
		font-size: 1.2rem;
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		min-width: 0;
	}

	h3 {
		font-size: 1.1rem;
	}

	.role {
		color: var(--accent);
		font-size: 0.9rem;
		font-weight: 600;
	}

	.did {
		color: var(--muted);
		font-size: 0.95rem;
	}

	a {
		margin-top: auto;
		padding-top: 0.25rem;
		font-weight: 600;
		text-underline-offset: 3px;
		overflow-wrap: anywhere;
	}
</style>
