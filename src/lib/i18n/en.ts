import type { Messages } from './types';

export const en = {
	meta: {
		title: 'Bratz · point of sale for small markets · 4Before',
		description:
			'Bratz is a point-of-sale system for small markets: a Flask + PostgreSQL API and a Flutter cashier app, built by the 4Before team as a technical high school project.'
	},
	newTab: '(opens in a new tab)',
	toggle: {
		label: 'Language'
	},
	hero: {
		eyebrow: 'A technical high school project by 4Before',
		tagline: 'A point-of-sale system for small markets.',
		summary:
			'The cashier logs in, finds products by name or code, applies the customer’s discounts, takes the payment and gets the change back. The API does the math and keeps the stock.',
		circleText: 'BRATZ · POINT OF SALE FOR SMALL MARKETS · FLASK API · FLUTTER APP · ',
		logoAlt: '4Before logo',
		stackLabel: 'Stack',
		reposLabel: 'Repositories',
		coreRepo: 'BratzCORE · API',
		caixaRepo: 'BratzCAIXA · app'
	},
	problem: {
		title: 'The problem',
		paragraphs: [
			'Most point-of-sale software is designed for big companies, with large teams, several departments and many branches. They are good systems, but they are hard to set up and do much more than a corner market needs.',
			'So the owner of a small market either bends the daily routine around a tool that does not fit, or skips it and keeps the stock and the balance in a notebook.',
			'Bratz started from that gap: a cashier app that does the few things a small market needs, and does them quickly.'
		]
	},
	how: {
		title: 'How it works',
		intro:
			'The app only says what was sold and how it was paid. The API decides prices, discounts, totals, change and stock, so every cashier gets the same numbers.',
		diagramLabel: 'Architecture: the Flutter app talks to the Flask API, which stores data in PostgreSQL.',
		app: {
			title: 'BratzCAIXA',
			body: 'Flutter app for the cashier. One bloc per feature.'
		},
		api: {
			title: 'BratzCORE',
			body: 'Flask REST API. Auth with JWT, sales, stock, customers.'
		},
		db: {
			title: 'PostgreSQL',
			body: 'Money stored as numeric. Migrations with Alembic.'
		},
		appToApi: 'HTTP + JSON',
		apiToDb: 'SQLAlchemy',
		videoTitle: 'A sale, start to finish',
		videoCaption:
			'Login, product search, a customer with a discount, cash payment with change, and the sale in the sales list.',
		videoFallback: 'Your browser cannot play this video.',
		galleryTitle: 'Screens',
		closeImage: 'Close',
		screens: {
			login: {
				alt: 'Bratz login screen with email and password fields.',
				caption: 'Login'
			},
			caixa: {
				alt: 'Cashier screen with several products in the cart and the sale total.',
				caption: 'Cashier with a full cart'
			},
			clientes: {
				alt: 'Customers screen listing customers and their discounts by category.',
				caption: 'Customers and discounts'
			},
			produtos: {
				alt: 'Products screen listing products with category, price and stock.',
				caption: 'Products and stock'
			},
			financas: {
				alt: 'Sales screen listing the sales made by the cashier.',
				caption: 'Sales'
			}
		}
	},
	engineering: {
		title: 'Engineering',
		intro: 'What is under the hood, with a link to where each piece lives.',
		linkLabel: 'See in the repo',
		items: {
			contract: {
				title: 'The server owns the money',
				body: 'The sale contract says the app sends only items, payment method and customer. Prices, discounts and change are computed by the API with numeric values, and retrying a sale never records it twice.'
			},
			openapi: {
				title: 'OpenAPI spec',
				body: 'Login and every endpoint the cashier app uses are described in an OpenAPI 3.1 file.'
			},
			tests: {
				title: 'Tests against a real Postgres',
				body: 'The API tests run against a real PostgreSQL database with the migrations applied. The app tests cover repositories and blocs.'
			},
			docker: {
				title: 'Docker',
				body: 'One docker compose up starts PostgreSQL and the API, runs the migrations and leaves it ready for the app.'
			},
			ci: {
				title: 'CI in both repos',
				body: 'GitHub Actions runs lint, tests and the Docker build on the API, and analyze, tests and a web build on the app, on every push and pull request.'
			},
			bloc: {
				title: 'The whole app in BLoC',
				body: 'Each feature has its own bloc. Screens only read state and send events; data access lives in repositories.'
			},
			license: {
				title: 'MIT license',
				body: 'Both repositories are open source under the MIT license.'
			}
		}
	},
	team: {
		title: 'The team',
		intro: 'Five students at the same technical high school. This is who did what.',
		githubLabel: 'GitHub profile of',
		members: {
			vitor: {
				role: 'Tech lead and developer',
				did: 'Wrote the software design (vision document v1.0) and the whole BratzCORE API, connected the app to it, and led the December 2026 restart: BLoC, tests, Docker and CI.'
			},
			schumann: {
				role: 'Developer (app)',
				did: 'Made the wireframe and the first structure of BratzCAIXA, drafted the finance, product and settings screens, and made the brand images.'
			},
			joao: {
				role: 'Developer (app)',
				did: 'Built the first screens, the customers screen and the home screen, and drafted the light and dark themes.'
			},
			romulo: {
				role: 'Developer (app)',
				did: 'Built the product registration pop-up, prepared the product and system screens for the API, and made the spinning logo on this page.'
			},
			alvaro: {
				role: 'Project manager',
				did: 'Managed the project.'
			}
		}
	},
	story: {
		title: 'The story',
		intro:
			'Bratz was a group project in a technical high school course. It was left half done in 2025 and finished in December 2026.',
		events: {
			vision: {
				date: 'Jul 7, 2025',
				title: 'Vision document',
				body: 'Problem, users, requirements and use cases written down before any code.'
			},
			wireframe: {
				date: 'Jul 14, 2025',
				title: 'Wireframe',
				body: 'First drawing of the cashier screens.'
			},
			firstVersion: {
				date: 'Late Aug 2025',
				title: 'First version',
				body: 'The first API and app talked to each other. The app still computed its own totals, and there were no real tests yet.'
			},
			restart: {
				date: 'Dec 2026',
				title: 'Finished',
				body: 'Sale contract computed on the server, the app rewritten in BLoC, tests against a real database, Docker and CI.'
			}
		}
	},
	footer: {
		org: '4Before on GitHub',
		license: 'MIT license',
		next: 'Next step: a web dashboard for the market owner.'
	}
} satisfies Messages;
