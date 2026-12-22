import { describe, expect, it } from 'vitest';
import { en } from '$lib/i18n/en';
import { pt } from '$lib/i18n/pt';
import { team } from './team';

describe('team', () => {
	it('lists the five members in alphabetical order', () => {
		expect(team.map((p) => p.id)).toEqual(['alvaro', 'schumann', 'joao', 'romulo', 'vitor']);
	});

	it('links the right GitHub accounts', () => {
		expect(team.find((p) => p.id === 'alvaro')?.github).toBeNull();
		expect(team.find((p) => p.id === 'vitor')?.github).toBe('vichsort');
		expect(team.find((p) => p.id === 'schumann')?.github).toBe('schumann7');
		expect(team.find((p) => p.id === 'joao')?.github).toBe('SoJoaomesmo');
		expect(team.find((p) => p.id === 'romulo')?.github).toBe('Romulooo');
	});

	it('uses full names', () => {
		expect(team.map((p) => p.name)).toEqual([
			'Álvaro Schenatto',
			'Gabriel Schumann',
			'João Victor Peruzzo',
			'Rômulo Horn',
			'Vitor Mignoni'
		]);
	});

	it('has a role and a description for everyone in both languages', () => {
		for (const l of [en, pt]) {
			for (const p of team) {
				expect(l.team.members[p.id].role).not.toBe('');
				expect(l.team.members[p.id].did).not.toBe('');
			}
		}
	});
});
