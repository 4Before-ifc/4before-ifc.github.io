<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { en } from '$lib/i18n/en';
	import { lang } from '$lib/i18n/lang.svelte';
	import { startIntro } from '$lib/motion';
	import { SITE_URL } from '$lib/content/links';
	import Hero from '$lib/components/Hero.svelte';

	onMount(async () => {
		lang.init();
		await tick();
		startIntro();
	});
</script>

<!-- O HTML pré-renderizado sai em inglês: é o que buscadores e prévias de link veem. -->
<svelte:head>
	<title>{en.meta.title}</title>
	<meta name="description" content={en.meta.description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={SITE_URL} />
	<meta property="og:title" content={en.meta.title} />
	<meta property="og:description" content={en.meta.description} />
	<meta property="og:image" content="{SITE_URL}media/bratz-demo-poster.webp" />
</svelte:head>

<main>
	<Hero />
</main>
