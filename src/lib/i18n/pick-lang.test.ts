import { afterEach, describe, expect, it, vi } from 'vitest';
import { pickLang, readSavedLang, STORAGE_KEY } from './pick-lang';

describe('pickLang', () => {
	it('uses Portuguese when the first browser language is pt', () => {
		expect(pickLang(null, ['pt-BR', 'en'])).toBe('pt');
		expect(pickLang(null, ['pt'])).toBe('pt');
		expect(pickLang(null, ['PT-pt'])).toBe('pt');
	});

	it('only looks at the first browser language', () => {
		expect(pickLang(null, ['en-US', 'pt-BR'])).toBe('en');
	});

	it('falls back to English', () => {
		expect(pickLang(null, ['es-ES'])).toBe('en');
		expect(pickLang(null, [])).toBe('en');
	});

	it('prefers a saved choice over the browser', () => {
		expect(pickLang('pt', ['en-US'])).toBe('pt');
		expect(pickLang('en', ['pt-BR'])).toBe('en');
	});

	it('ignores an invalid saved value', () => {
		expect(pickLang('fr', ['pt-BR'])).toBe('pt');
	});
});

describe('readSavedLang', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('returns the stored value', () => {
		vi.stubGlobal('localStorage', { getItem: (k: string) => (k === STORAGE_KEY ? 'pt' : null) });
		expect(readSavedLang()).toBe('pt');
	});

	it('returns null when localStorage throws', () => {
		vi.stubGlobal('localStorage', {
			getItem: () => {
				throw new Error('SecurityError');
			}
		});
		expect(readSavedLang()).toBeNull();
	});

	it('returns null when localStorage does not exist', () => {
		vi.stubGlobal('localStorage', undefined);
		expect(readSavedLang()).toBeNull();
	});
});
