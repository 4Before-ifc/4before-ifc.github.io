<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { en } from '$lib/i18n/en';
	import { lang } from '$lib/i18n/lang.svelte';
	import { startIntro } from '$lib/motion';
	import { SITE_URL } from '$lib/content/links';
	import Engineering from '$lib/components/Engineering.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import HowItWorks from '$lib/components/HowItWorks.svelte';
	import Problem from '$lib/components/Problem.svelte';
	import Story from '$lib/components/Story.svelte';
	import Team from '$lib/components/Team.svelte';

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
	<meta property="og:image" content="{SITE_URL}media/bratz-og.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={en.how.screens.caixa.alt} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<main>
	<Hero />
	<Problem />
	<HowItWorks />
	<Engineering />
	<Team />
	<Story />
</main>
<Footer />
