import type { EngineeringId } from '$lib/i18n/types';

export const ORG_URL = 'https://github.com/4Before-ifc';
export const CORE_URL = `${ORG_URL}/BratzCORE`;
export const CAIXA_URL = `${ORG_URL}/BratzCAIXA`;
export const SITE_URL = 'https://4before-ifc.github.io/';

const CORE_FILE = `${CORE_URL}/blob/master`;
const CORE_DIR = `${CORE_URL}/tree/master`;
const CAIXA_FILE = `${CAIXA_URL}/blob/main`;
const CAIXA_DIR = `${CAIXA_URL}/tree/main`;

/** Tecnologias mostradas no topo (iguais nas duas línguas). */
export const STACK = ['Flask', 'PostgreSQL', 'Flutter', 'BLoC', 'Docker', 'GitHub Actions'] as const;

export interface RepoLink {
	repo: 'BratzCORE' | 'BratzCAIXA';
	href: string;
}

/** Onde cada ponto da seção "Engenharia" está nos repositórios, na ordem da página. */
export const ENGINEERING: readonly { id: EngineeringId; links: readonly RepoLink[] }[] = [
	{ id: 'contract', links: [{ repo: 'BratzCORE', href: `${CORE_FILE}/docs/contrato-venda.md` }] },
	{ id: 'openapi', links: [{ repo: 'BratzCORE', href: `${CORE_FILE}/docs/openapi.yaml` }] },
	{
		id: 'tests',
		links: [
			{ repo: 'BratzCORE', href: `${CORE_DIR}/tests` },
			{ repo: 'BratzCAIXA', href: `${CAIXA_DIR}/test` }
		]
	},
	{ id: 'docker', links: [{ repo: 'BratzCORE', href: `${CORE_FILE}/docker-compose.yml` }] },
	{
		id: 'ci',
		links: [
			{ repo: 'BratzCORE', href: `${CORE_FILE}/.github/workflows/ci.yml` },
			{ repo: 'BratzCAIXA', href: `${CAIXA_FILE}/.github/workflows/ci.yml` }
		]
	},
	{ id: 'bloc', links: [{ repo: 'BratzCAIXA', href: `${CAIXA_DIR}/lib/features` }] },
	{
		id: 'license',
		links: [
			{ repo: 'BratzCORE', href: `${CORE_FILE}/LICENSE` },
			{ repo: 'BratzCAIXA', href: `${CAIXA_FILE}/LICENSE` }
		]
	}
];
