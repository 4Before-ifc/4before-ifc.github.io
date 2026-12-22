import { LANGS, type Lang } from './types';

export const STORAGE_KEY = 'bratz-home-lang';

function isLang(value: string | null): value is Lang {
	return value !== null && (LANGS as readonly string[]).includes(value);
}

/**
 * Decide a língua da página: escolha salva válida → primeiro idioma do
 * navegador (pt* vira português) → inglês.
 */
export function pickLang(saved: string | null, languages: readonly string[]): Lang {
	if (isLang(saved)) return saved;
	const first = languages[0]?.toLowerCase() ?? '';
	return first.startsWith('pt') ? 'pt' : 'en';
}

/** Lê a escolha salva; nunca lança erro (modo privado, cookies bloqueados). */
export function readSavedLang(): string | null {
	try {
		return localStorage.getItem(STORAGE_KEY);
	} catch {
		return null;
	}
}

/** Salva a escolha; falhas de armazenamento são ignoradas. */
export function saveLang(lang: Lang): void {
	try {
		localStorage.setItem(STORAGE_KEY, lang);
	} catch {
		// sem armazenamento: a escolha vale só nesta visita
	}
}
