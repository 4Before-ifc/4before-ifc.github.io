<script lang="ts">
	import { team } from '$lib/content/team';
	import { lang } from '$lib/i18n/lang.svelte';
	import { reveal } from '$lib/motion';
	import MemberCard from './MemberCard.svelte';

	const m = $derived(lang.m.team);
</script>

<section class="section" aria-labelledby="team-title">
	<div class="inner">
		<h2 id="team-title" use:reveal>{m.title}</h2>
		<p class="lead" use:reveal>{m.intro}</p>

		<ul class="grid">
			{#each team as member (member.id)}
				<li use:reveal>
					<MemberCard
						{member}
						role={m.members[member.id].role}
						did={m.members[member.id].did}
						githubLabel={m.githubLabel}
					/>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 21rem), 1fr));
		gap: 1.25rem;
		margin-top: 2.5rem;
		list-style: none;
	}
</style>
