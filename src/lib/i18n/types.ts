export type Lang = 'en' | 'pt';

export const LANGS: readonly Lang[] = ['en', 'pt'];

export type MemberId = 'vitor' | 'schumann' | 'joao' | 'romulo' | 'alvaro';

export type ScreenId = 'login' | 'caixa' | 'clientes' | 'produtos' | 'financas';

export type EngineeringId = 'contract' | 'openapi' | 'tests' | 'docker' | 'ci' | 'bloc' | 'license';

export type StoryId = 'vision' | 'wireframe' | 'firstVersion' | 'restart';

interface TitleBody {
	title: string;
	body: string;
}

/** Todos os textos da página. `en` e `pt` têm exatamente esta forma. */
export interface Messages {
	meta: {
		title: string;
		description: string;
	};
	/** Aviso para leitores de tela nos links que abrem em outra aba. */
	newTab: string;
	toggle: {
		/** Nome do grupo de botões de idioma, para leitores de tela. */
		label: string;
	};
	hero: {
		eyebrow: string;
		tagline: string;
		summary: string;
		/** Texto que gira em volta da logo (até 90 caracteres). */
		circleText: string;
		logoAlt: string;
		stackLabel: string;
		reposLabel: string;
		coreRepo: string;
		caixaRepo: string;
	};
	problem: {
		title: string;
		paragraphs: string[];
	};
	how: {
		title: string;
		intro: string;
		diagramLabel: string;
		app: TitleBody;
		api: TitleBody;
		db: TitleBody;
		appToApi: string;
		apiToDb: string;
		videoTitle: string;
		videoCaption: string;
		videoFallback: string;
		galleryTitle: string;
		closeImage: string;
		screens: Record<ScreenId, { alt: string; caption: string }>;
	};
	engineering: {
		title: string;
		intro: string;
		linkLabel: string;
		items: Record<EngineeringId, TitleBody>;
	};
	team: {
		title: string;
		intro: string;
		githubLabel: string;
		members: Record<MemberId, { role: string; did: string }>;
	};
	story: {
		title: string;
		intro: string;
		events: Record<StoryId, TitleBody & { date: string }>;
	};
	footer: {
		org: string;
		license: string;
		next: string;
	};
}
