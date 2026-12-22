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
			await page.getByRole('button', { name: en.toggle.label }).click();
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
