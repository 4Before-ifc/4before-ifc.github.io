// Grava o fluxo de venda do BratzCAIXA (Flutter web) e tira os prints das telas.
// Requer a API com os dados de seed.mjs e o app servido em APP_URL.
//
//   APP_URL=http://127.0.0.1:8765/ node scripts/capture/capture.mjs
//
// Saída em scripts/capture/.out/: raw.webm, marks.json (início e fim do trecho
// do vídeo, em segundos) e screens/*.png.

import { chromium } from '@playwright/test';
import { mkdir, rm, writeFile, rename } from 'node:fs/promises';
import { join } from 'node:path';

const APP_URL = process.env.APP_URL ?? 'http://127.0.0.1:8765/';
const OUT = join(import.meta.dirname, '.out');
const SIZE = { width: 1280, height: 800 };
const CASHIER = { email: 'caixa01@market.com', password: 'CaixaPass123!' };

await rm(OUT, { recursive: true, force: true });
await mkdir(join(OUT, 'screens'), { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
	viewport: SIZE,
	deviceScaleFactor: 1,
	recordVideo: { dir: OUT, size: SIZE }
});
const page = await context.newPage();
const t0 = Date.now();
const marks = {};
const mark = (name) => (marks[name] = (Date.now() - t0) / 1000);
const pause = (ms) => page.waitForTimeout(ms);
const shot = (name) => page.screenshot({ path: join(OUT, 'screens', `${name}.png`) });

// O app mostra um aviso (SnackBar) a cada produto adicionado e a cada venda.
// Os avisos entram numa fila e duram uns 4 s cada; eles não aparecem de forma
// confiável na árvore de acessibilidade, então os prints esperam a fila acabar.
let toastsUntil = 0;
const toast = () => (toastsUntil = Math.max(Date.now(), toastsUntil) + 4600);
async function noSnackBar() {
	const wait = toastsUntil - Date.now();
	if (wait > 0) await pause(wait);
}

/** Clica num campo de texto do Flutter (pelo rótulo de acessibilidade) e digita. */
async function type(label, text) {
	await page.getByLabel(label).click();
	await pause(250);
	await page.keyboard.type(text, { delay: 35 });
}

async function addProduct(search, name, times = 1) {
	for (let i = 0; i < times; i++) {
		await type('Buscar por nome', search);
		await page.getByRole('button', { name }).click();
		toast();
		await pause(350);
	}
}

async function fillCart() {
	await addProduct('arroz', /Arroz branco/);
	await addProduct('café', /Café torrado/);
	await addProduct('maçã', /Maçã gala/);
	await addProduct('leite', /Leite integral/, 2);

	await page.getByRole('button', { name: 'Identificar Cliente' }).click();
	await pause(400);
	await type('Buscar por nome ou CPF...', 'joana');
	await page.getByRole('button', { name: 'Joana Silva' }).click();
	await pause(900);
}

// Liga a árvore de semântica do Flutter, que expõe botões e campos ao Playwright.
await page.goto(APP_URL);
await page.waitForSelector('flt-semantics-placeholder', { state: 'attached', timeout: 60_000 });
await page.evaluate(() => document.querySelector('flt-semantics-placeholder').click());
await page.getByLabel('Email').waitFor();
await pause(800);
await shot('login');

// Começo do trecho do vídeo.
mark('start');
await type('Email', CASHIER.email);
await type('Senha', CASHIER.password);
await pause(300);
await page.getByRole('button', { name: 'Entrar' }).click();
await page.getByRole('button', { name: 'Sistema' }).waitFor();
await pause(900);
await page.getByRole('button', { name: 'Sistema' }).click();
await page.getByRole('button', { name: 'Finalizar Venda' }).waitFor();
await pause(600);

await fillCart();

await page.getByRole('button', { name: 'Finalizar Venda' }).click();
await pause(700);
await type('Valor Recebido', '100');
await pause(700);
await page.getByRole('button', { name: 'Confirmar Pagamento' }).click();
toast();
await pause(2200);

await page.getByRole('button', { name: 'Início' }).click();
await page.getByRole('button', { name: 'Financeiro' }).click();
await pause(2200);
mark('end');
await noSnackBar();
await shot('financas');

// Prints das outras telas (fora do trecho do vídeo).
await page.getByRole('button', { name: 'Início' }).click();
await page.getByRole('button', { name: 'Clientes' }).click();
await pause(1500);
await shot('clientes');
await page.getByRole('button', { name: 'Início' }).click();
await page.getByRole('button', { name: 'Produtos' }).click();
await pause(1500);
await shot('produtos');

// Caixa com o carrinho cheio: monta de novo, sem fechar a venda.
await page.getByRole('button', { name: 'Início' }).click();
await page.getByRole('button', { name: 'Sistema' }).click();
await page.getByRole('button', { name: 'Finalizar Venda' }).waitFor();
await fillCart();
await noSnackBar();
await shot('caixa');

const video = page.video();
await context.close();
await browser.close();
await rename(await video.path(), join(OUT, 'raw.webm'));
await writeFile(join(OUT, 'marks.json'), JSON.stringify(marks, null, 2));
console.log('marks', marks);
