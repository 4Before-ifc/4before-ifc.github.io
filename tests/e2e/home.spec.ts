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
