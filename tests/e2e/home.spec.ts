import { expect, test } from '@playwright/test';
import { en } from '../../src/lib/i18n/en';
import { pt } from '../../src/lib/i18n/pt';

test.describe('language', () => {
	test.describe('English browser', () => {
		test.use({ locale: 'en-US' });

		test('opens in English by default', async ({ page }) => {
			await page.goto('/');
			await expect(page.locator('html')).toHaveAttribute('lang', 'en');
			await expect(page.locator('h1')).toContainText('Bratz');
			await expect(page.getByText(en.hero.tagline)).toBeVisible();
		});

		test('the toggle switches to Portuguese and remembers it', async ({ page }) => {
			await page.goto('/');
			// o nome do grupo muda com a língua
			const toggle = page.getByRole('group', { name: new RegExp(`${en.toggle.label}|${pt.toggle.label}`) });
			await expect(toggle.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
			await toggle.getByRole('button', { name: 'PT' }).click();
			await expect(toggle.getByRole('button', { name: 'PT' })).toHaveAttribute('aria-pressed', 'true');
			await expect(toggle.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'false');
			await expect(page.getByText(pt.hero.tagline)).toBeVisible();
			await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
			await page.reload();
			await expect(page.getByText(pt.hero.tagline)).toBeVisible();
			await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
		});
	});

	test.describe('Portuguese browser', () => {
		test.use({ locale: 'pt-BR' });

		test('opens in Portuguese', async ({ page }) => {
			await page.goto('/');
			await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
			await expect(page.getByText(pt.hero.tagline)).toBeVisible();
		});
	});
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false, locale: 'pt-BR' });

	test('shows the English page', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByText(en.hero.tagline)).toBeVisible();
	});
});

test('safety net shows the content when the app scripts never load', async ({ page }) => {
	await page.route('**/_app/**/*.js', (route) => route.abort());
	await page.goto('/');
	await expect(page.locator('main')).toHaveCSS('opacity', '1', { timeout: 3000 });
	await expect(page.getByText(en.hero.tagline)).toBeVisible();
});

test.describe('sections', () => {
	test.use({ locale: 'en-US' });

	test('all sections are on the page', async ({ page }) => {
		await page.goto('/');
		for (const title of [
			en.problem.title,
			en.how.title,
			en.engineering.title,
			en.team.title,
			en.story.title
		]) {
			await expect(page.getByRole('heading', { level: 2, name: title })).toBeAttached();
		}

		const team = page.getByRole('region', { name: en.team.title });
		await expect(team.getByRole('listitem')).toHaveCount(5);

		const how = page.getByRole('region', { name: en.how.title });
		await expect(how.locator('video source[type="video/webm"]')).toHaveAttribute('src', /\.webm$/);
		await expect(how.locator('video source[type="video/mp4"]')).toHaveAttribute('src', /\.mp4$/);

		const gallery = how.getByRole('list', { name: en.how.galleryTitle });
		const images = gallery.locator('img');
		await expect(images).toHaveCount(5);
		for (const img of await images.all()) {
			await expect(img).toHaveAttribute('alt', /\S/);
		}

		await expect(page.getByRole('contentinfo')).toContainText(en.footer.next);
	});

	test('the media files exist', async ({ page, request }) => {
		await page.goto('/');
		const sources = await page
			.locator('video source, video[poster], img')
			.evaluateAll((els) =>
				els.map((e) => e.getAttribute('src') ?? e.getAttribute('poster')).filter((s) => s?.startsWith('/'))
			);
		expect(sources.length).toBeGreaterThan(5);
		for (const src of sources) {
			expect((await request.get(src!)).status(), src!).toBe(200);
		}
	});

	test('has no fake marketing copy', async ({ page }) => {
		for (const locale of ['en-US', 'pt-BR']) {
			const context = await page.context().browser()!.newContext({ locale });
			const p = await context.newPage();
			await p.goto('/');
			await expect(p.locator('main')).toHaveCSS('opacity', '1');
			const text = await p.locator('body').innerText();
			for (const banned of ['24h', 'Quero conhecer', 'Q&A']) expect(text).not.toContain(banned);
			await context.close();
		}
	});
});

test.describe('phone 360 px', () => {
	test.use({ viewport: { width: 360, height: 740 }, locale: 'en-US' });

	test('has no horizontal scroll and the logo fits', async ({ page }) => {
		await page.goto('/');
		await expect(page.locator('main')).toHaveCSS('opacity', '1');
		// lê em vários momentos da rotação
		for (let i = 0; i < 4; i++) {
			expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
			const box = await page.locator('header svg').first().boundingBox();
			expect(box!.width).toBeLessThanOrEqual(360);
			await page.waitForTimeout(700);
		}
	});
});

test.describe('reduced motion', () => {
	test.use({ reducedMotion: 'reduce', locale: 'en-US' });

	test('shows everything without animation', async ({ page }) => {
		await page.goto('/');
		await expect(page.locator('main')).toHaveCSS('opacity', '1');
		for (const section of await page.locator('section').all()) {
			await expect(section).toBeVisible();
			const hidden = await section.evaluate((el) =>
				[el, ...el.querySelectorAll('*')]
					// <source> e afins não são renderizados e não têm opacidade calculada
					.filter((e) => e.getClientRects().length > 0)
					.filter((e) => getComputedStyle(e).opacity !== '1').length
			);
			expect(hidden).toBe(0);
		}

		const logo = page.locator('header svg').first();
		const before = await logo.evaluate((el) => el.outerHTML + getComputedStyle(el).transform);
		await page.waitForTimeout(1000);
		const after = await logo.evaluate((el) => el.outerHTML + getComputedStyle(el).transform);
		expect(after).toBe(before);

		const video = page.locator('video');
		await expect(video).not.toHaveAttribute('autoplay');
		await expect(video).toHaveAttribute('controls');
		expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
	});
});

test.describe('motion allowed', () => {
	test.use({ locale: 'en-US' });

	test('the video plays on its own and the logo spins', async ({ page }) => {
		await page.goto('/');
		const video = page.locator('video');
		await expect(video).toHaveAttribute('autoplay');
		await expect(video).not.toHaveAttribute('controls');

		const logo = page.locator('header svg').first();
		const before = await logo.evaluate((el) => el.outerHTML + getComputedStyle(el).transform);
		await page.waitForTimeout(500);
		const after = await logo.evaluate((el) => el.outerHTML + getComputedStyle(el).transform);
		expect(after).not.toBe(before);
	});
});

test.describe('keyboard', () => {
	test.use({ locale: 'en-US' });

	test('reaches the language toggle and both repos with a visible focus', async ({ page }) => {
		await page.goto('/');
		await expect(page.locator('main')).toHaveCSS('opacity', '1');
		const wanted = new Set(['PT', en.hero.coreRepo, en.hero.caixaRepo]);
		for (let i = 0; i < 10 && wanted.size > 0; i++) {
			await page.keyboard.press('Tab');
			const focused = await page.evaluate(() => {
				const el = document.activeElement as HTMLElement;
				const style = getComputedStyle(el);
				return {
					// texto visível (sem o nome completo da língua, que é só para leitores de tela)
					name: [...el.childNodes]
						.filter((n) => !(n instanceof HTMLElement && n.classList.contains('sr-only')))
						.map((n) => n.textContent)
						.join('')
						.trim(),
					outline: style.outlineStyle,
					width: style.outlineWidth
				};
			});
			if (wanted.has(focused.name)) {
				expect(focused.outline, focused.name).not.toBe('none');
				expect(focused.width, focused.name).not.toBe('0px');
				wanted.delete(focused.name);
			}
		}
		expect([...wanted]).toEqual([]);
	});
});

test.describe('Portuguese browser, whole page', () => {
	test.use({ locale: 'pt-BR' });

	test('uses the Portuguese title and texts', async ({ page }) => {
		await page.goto('/');
		await expect(page).toHaveTitle(pt.meta.title);
		await expect(page.getByRole('heading', { level: 2, name: pt.team.title })).toBeAttached();
		await expect(page.getByRole('contentinfo')).toContainText(pt.footer.next);
	});
});
