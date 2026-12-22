import { describe, expect, it } from 'vitest';
import { en } from './en';
import { pt } from './pt';

function emptyPaths(value: unknown, path = ''): string[] {
	if (typeof value === 'string') return value.trim() === '' ? [path] : [];
	if (Array.isArray(value)) {
		if (value.length === 0) return [path];
		return value.flatMap((v, i) => emptyPaths(v, `${path}[${i}]`));
	}
	if (value && typeof value === 'object') {
		return Object.entries(value).flatMap(([k, v]) => emptyPaths(v, path ? `${path}.${k}` : k));
	}
	return [];
}

function keyPaths(value: unknown, path = ''): string[] {
	if (value && typeof value === 'object' && !Array.isArray(value)) {
		return Object.entries(value).flatMap(([k, v]) => keyPaths(v, path ? `${path}.${k}` : k));
	}
	return [path];
}

describe.each([
	['en', en],
	['pt', pt]
])('messages %s', (_name, m) => {
	it('has no empty strings or lists', () => {
		expect(emptyPaths(m)).toEqual([]);
	});

	it('has a page title', () => {
		expect(m.meta.title.trim()).not.toBe('');
	});

	it('keeps the circle text short enough to fit the logo', () => {
		expect(m.hero.circleText.length).toBeLessThanOrEqual(90);
	});
});

describe('en and pt', () => {
	it('have the same keys', () => {
		expect(keyPaths(pt).sort()).toEqual(keyPaths(en).sort());
	});

	it('have the same number of paragraphs in the problem section', () => {
		expect(pt.problem.paragraphs.length).toBe(en.problem.paragraphs.length);
	});
});
