import type { MemberId } from '$lib/i18n/types';

export interface Member {
	id: MemberId;
	name: string;
	/** Usuário do GitHub; `null` para quem não tem link. */
	github: string | null;
}

/** O grupo, em ordem alfabética. Papel e descrição vêm de `m.team.members[id]`. */
export const team: readonly Member[] = ([
	{ id: 'vitor', name: 'Vitor Mignoni', github: 'vichsort' },
	{ id: 'schumann', name: 'Gabriel Schumann', github: 'schumann7' },
	{ id: 'joao', name: 'João Victor Peruzzo', github: 'SoJoaomesmo' },
	{ id: 'romulo', name: 'Rômulo Horn', github: 'Romulooo' },
	{ id: 'alvaro', name: 'Álvaro Schenatto', github: null }
] satisfies Member[]).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
