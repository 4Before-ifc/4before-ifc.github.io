import { en } from './en';
import { pickLang, readSavedLang, saveLang } from './pick-lang';
import { pt } from './pt';
import type { Lang, Messages } from './types';

const MESSAGES: Record<Lang, Messages> = { en, pt };
const HTML_LANG: Record<Lang, string> = { en: 'en', pt: 'pt-BR' };

class LangState {
	current = $state<Lang>('en');

	get m(): Messages {
		return MESSAGES[this.current];
	}

	/** Decide a língua ao abrir a página (sem salvar a escolha). */
	init(): void {
		this.apply(pickLang(readSavedLang(), navigator.languages ?? []));
	}

	/** Troca a língua pelo botão e lembra a escolha. */
	set(l: Lang): void {
		saveLang(l);
		this.apply(l);
	}

	private apply(l: Lang): void {
		this.current = l;
		document.documentElement.lang = HTML_LANG[l];
		document.title = MESSAGES[l].meta.title;
	}
}

export const lang = new LangState();
