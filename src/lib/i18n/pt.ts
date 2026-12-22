import type { Messages } from './types';

export const pt = {
	meta: {
		title: 'Bratz · frente de caixa para mercados pequenos · 4Before',
		description:
			'O Bratz é um sistema de frente de caixa para mercados pequenos: uma API em Flask + PostgreSQL e um app de caixa em Flutter, feitos pelo grupo 4Before como trabalho do ensino médio técnico.'
	},
	newTab: '(abre em nova aba)',
	toggle: {
		label: 'Idioma'
	},
	hero: {
		eyebrow: 'Um trabalho do ensino médio técnico, feito pela 4Before',
		tagline: 'Um sistema de frente de caixa para mercados pequenos.',
		summary:
			'O operador faz login, busca o produto por nome ou código, aplica os descontos do cliente, recebe o pagamento e vê o troco. A API faz as contas e cuida do estoque.',
		circleText: 'BRATZ · FRENTE DE CAIXA PARA MERCADOS PEQUENOS · API EM FLASK · APP EM FLUTTER · ',
		logoAlt: 'Logo da 4Before',
		stackLabel: 'Tecnologias',
		reposLabel: 'Repositórios',
		coreRepo: 'BratzCORE · API',
		caixaRepo: 'BratzCAIXA · app'
	},
	problem: {
		title: 'O problema',
		paragraphs: [
			'A maioria dos sistemas de caixa é pensada para empresas grandes, com equipes grandes, vários setores e muitas filiais. São bons sistemas, mas são difíceis de configurar e fazem muito mais do que um mercado de bairro precisa.',
			'Aí o dono do mercado pequeno ou adapta a rotina a uma ferramenta que não serve para ele, ou desiste dela e anota o estoque e o balanço num caderno.',
			'O Bratz nasceu dessa lacuna: um app de caixa que faz as poucas coisas que um mercado pequeno precisa, e faz rápido.'
		]
	},
	how: {
		title: 'Como funciona',
		intro:
			'O app só diz o que foi vendido e como foi pago. A API decide preços, descontos, total, troco e estoque, então todo caixa chega aos mesmos números.',
		diagramLabel: 'Arquitetura: o app em Flutter conversa com a API em Flask, que guarda os dados no PostgreSQL.',
		app: {
			title: 'BratzCAIXA',
			body: 'App do caixa em Flutter. Um bloc por funcionalidade.'
		},
		api: {
			title: 'BratzCORE',
			body: 'API REST em Flask. Login com JWT, vendas, estoque, clientes.'
		},
		db: {
			title: 'PostgreSQL',
			body: 'Dinheiro guardado em numeric. Migrações com Alembic.'
		},
		appToApi: 'HTTP + JSON',
		apiToDb: 'SQLAlchemy',
		videoTitle: 'Uma venda do começo ao fim',
		videoCaption:
			'Login, busca de produto, cliente com desconto, pagamento em dinheiro com troco e a venda na lista de vendas.',
		videoFallback: 'Seu navegador não consegue tocar este vídeo.',
		galleryTitle: 'Telas',
		closeImage: 'Fechar',
		screens: {
			login: {
				alt: 'Tela de login do Bratz com os campos de e-mail e senha.',
				caption: 'Login'
			},
			caixa: {
				alt: 'Tela do caixa com vários produtos no carrinho e o total da venda.',
				caption: 'Caixa com o carrinho cheio'
			},
			clientes: {
				alt: 'Tela de clientes com a lista de clientes e seus descontos por categoria.',
				caption: 'Clientes e descontos'
			},
			produtos: {
				alt: 'Tela de produtos com a lista de produtos, categoria, preço e estoque.',
				caption: 'Produtos e estoque'
			},
			financas: {
				alt: 'Tela de vendas com a lista das vendas feitas pelo operador.',
				caption: 'Vendas'
			}
		}
	},
	engineering: {
		title: 'Engenharia',
		intro: 'O que tem por baixo, com link para onde cada parte está.',
		linkLabel: 'Ver no repositório',
		items: {
			contract: {
				title: 'O dinheiro é do servidor',
				body: 'Pelo contrato de venda, o app manda só os itens, a forma de pagamento e o cliente. Preços, descontos e troco são calculados pela API com valores numeric, e repetir o envio de uma venda nunca a registra duas vezes.'
			},
			openapi: {
				title: 'Especificação OpenAPI',
				body: 'O login e todos os endpoints que o app de caixa usa estão descritos num arquivo OpenAPI 3.1.'
			},
			tests: {
				title: 'Testes com Postgres de verdade',
				body: 'Os testes da API rodam num PostgreSQL real, com as migrações aplicadas. Os testes do app cobrem os repositórios e os blocs.'
			},
			docker: {
				title: 'Docker',
				body: 'Um docker compose up sobe o PostgreSQL e a API, roda as migrações e deixa tudo pronto para o app.'
			},
			ci: {
				title: 'CI nos dois repositórios',
				body: 'O GitHub Actions roda lint, testes e o build da imagem Docker na API, e analyze, testes e o build web no app, a cada push e pull request.'
			},
			bloc: {
				title: 'O app inteiro em BLoC',
				body: 'Cada funcionalidade tem o seu bloc. As telas só leem o estado e disparam eventos; o acesso aos dados fica nos repositórios.'
			},
			license: {
				title: 'Licença MIT',
				body: 'Os dois repositórios são código aberto, com licença MIT.'
			}
		}
	},
	team: {
		title: 'O grupo',
		intro: 'Cinco estudantes do mesmo curso técnico. Quem fez o quê:',
		githubLabel: 'Perfil no GitHub de',
		members: {
			vitor: {
				role: 'Tech lead e desenvolvedor',
				did: 'Escreveu o projeto de software (documento de visão v1.0) e a API BratzCORE inteira, integrou o app com ela e conduziu a retomada de dezembro de 2026: BLoC, testes, Docker e CI.'
			},
			schumann: {
				role: 'Desenvolvedor (app)',
				did: 'Fez o wireframe e a estrutura inicial do BratzCAIXA, os rascunhos das telas de finanças, produtos e configurações, e as imagens da marca.'
			},
			joao: {
				role: 'Desenvolvedor (app)',
				did: 'Fez as primeiras telas, a tela de clientes e a tela inicial, e o rascunho dos temas claro e escuro.'
			},
			romulo: {
				role: 'Desenvolvedor (app)',
				did: 'Fez o pop-up de cadastro de produto, preparou as telas de produtos e de sistema para a API e criou a logo com texto girando desta página.'
			},
			alvaro: {
				role: 'Gerente de projeto',
				did: 'Gerenciou o projeto.'
			}
		}
	},
	story: {
		title: 'A história',
		intro:
			'O Bratz foi um trabalho em grupo de um curso técnico integrado ao ensino médio. Ficou pela metade em 2025 e foi terminado em dezembro de 2026.',
		events: {
			vision: {
				date: '07/07/2025',
				title: 'Documento de visão',
				body: 'Problema, usuários, requisitos e casos de uso escritos antes de qualquer código.'
			},
			wireframe: {
				date: '14/07/2025',
				title: 'Wireframe',
				body: 'O primeiro desenho das telas do caixa.'
			},
			firstVersion: {
				date: 'Fim de agosto de 2025',
				title: 'Primeira versão',
				body: 'A primeira API e o primeiro app já conversavam. O app ainda calculava os próprios totais, e não havia testes de verdade.'
			},
			restart: {
				date: 'Dezembro de 2026',
				title: 'Terminado',
				body: 'Contrato de venda calculado no servidor, app reescrito em BLoC, testes com banco de verdade, Docker e CI.'
			}
		}
	},
	footer: {
		org: '4Before no GitHub',
		license: 'Licença MIT',
		next: 'Próximo passo: um painel web para o dono do mercado.'
	}
} satisfies Messages;
