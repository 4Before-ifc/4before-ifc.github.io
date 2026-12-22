// Prepara dados de demonstração no BratzCORE pela própria API (Node 22, sem dependências).
// Idempotente: rodar de novo não duplica nada.
//
//   API_URL=http://localhost:5000/bratz node scripts/capture/seed.mjs

const API = process.env.API_URL ?? 'http://localhost:5000/bratz';
const OWNER = { email: 'owner@market.com', password: 'StrongPass123!' };
const CASHIER = { email: 'caixa01@market.com', password: 'CaixaPass123!' };

// Produtos de mercado com marcas fictícias.
const PRODUCTS = [
	{ item: 'Arroz branco 5 kg', brand: 'Grão Bom', category: 'Grãos', purchase_value: 21.5, sale_value: 27.9, stock: 40 },
	{ item: 'Feijão carioca 1 kg', brand: 'Grão Bom', category: 'Grãos', purchase_value: 5.9, sale_value: 8.49, stock: 60 },
	{ item: 'Café torrado 500 g', brand: 'Serra Azul', category: 'Mercearia', purchase_value: 13.2, sale_value: 18.9, stock: 35 },
	{ item: 'Açúcar cristal 2 kg', brand: 'Serra Azul', category: 'Mercearia', purchase_value: 6.8, sale_value: 9.8, stock: 30 },
	{ item: 'Leite integral 1 L', brand: 'Vale Verde', category: 'Laticínios', purchase_value: 3.9, sale_value: 5.49, stock: 80 },
	{ item: 'Pão de forma 500 g', brand: 'Vale Verde', category: 'Padaria', purchase_value: 5.6, sale_value: 8.99, stock: 25 },
	{ item: 'Maçã gala 1 kg', brand: 'Do Sítio', category: 'Hortifruti', purchase_value: 7.5, sale_value: 11.9, stock: 30 },
	{ item: 'Tomate 1 kg', brand: 'Do Sítio', category: 'Hortifruti', purchase_value: 4.8, sale_value: 7.99, stock: 30 },
	{ item: 'Suco de laranja 1 L', brand: 'Do Sítio', category: 'Bebidas', purchase_value: 6.2, sale_value: 9.5, stock: 24 },
	{ item: 'Água mineral 1,5 L', brand: 'Serra Azul', category: 'Bebidas', purchase_value: 1.6, sale_value: 2.99, stock: 120 },
	{ item: 'Sabão em pó 1 kg', brand: 'Casa Limpa', category: 'Limpeza', purchase_value: 9.9, sale_value: 14.9, stock: 20 },
	{ item: 'Detergente 500 ml', brand: 'Casa Limpa', category: 'Limpeza', purchase_value: 1.7, sale_value: 2.79, stock: 50 }
];

// Clientes fictícios; CPFs de dígitos repetidos nunca são emitidos.
const CLIENTS = [
	{ cpf: '11111111111', name: 'Joana Silva', nickname: 'Dona Joana', discounts: { hortifruti: 10, geral: 5 } },
	{ cpf: '22222222222', name: 'Carlos Souza', nickname: null, discounts: { bebidas: 8 } },
	{ cpf: '33333333333', name: 'Lúcia Pereira', nickname: null, discounts: null }
];

// Dados do seeder do BratzCORE que não entram nas imagens (nomes que parecem de pessoas reais).
const SEEDER_CLIENT_CPFS = ['12345678900', '22345678900'];
const SEEDER_PRODUCTS = ['Chaveiro', 'Boné Trucker', 'Coca-Cola 2L'];

// Vendas de exemplo do caixa01, para a lista de vendas não ficar vazia. Os ids
// são fixos: a API não registra de novo uma venda com o mesmo id.
const SALES = [
	{ id: '6d1f0b8e-0c1a-4c55-9b1e-000000000001', payment_method: 'Pix', client: null, items: [['Pão de forma 500 g', 1], ['Leite integral 1 L', 3]] },
	{ id: '6d1f0b8e-0c1a-4c55-9b1e-000000000002', payment_method: 'Dinheiro', received_value: 50, client: '22222222222', items: [['Água mineral 1,5 L', 6], ['Suco de laranja 1 L', 2]] },
	{ id: '6d1f0b8e-0c1a-4c55-9b1e-000000000003', payment_method: 'Débito', client: null, items: [['Arroz branco 5 kg', 1], ['Feijão carioca 1 kg', 2], ['Tomate 1 kg', 1]] },
	{ id: '6d1f0b8e-0c1a-4c55-9b1e-000000000004', payment_method: 'Crédito', client: '33333333333', items: [['Sabão em pó 1 kg', 1], ['Detergente 500 ml', 3]] }
];

async function call(method, path, token, body) {
	const res = await fetch(`${API}${path}`, {
		method,
		headers: {
			'Content-Type': 'application/json',
			...(token ? { Authorization: `Bearer ${token}` } : {})
		},
		body: body === undefined ? undefined : JSON.stringify(body)
	});
	const json = await res.json().catch(() => ({}));
	if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${json.message ?? ''}`);
	return json.data;
}

async function allProducts(token) {
	const list = [];
	for (let page = 1; ; page++) {
		const data = await call('GET', `/products?per_page=100&page=${page}`, token);
		list.push(...data.products);
		if (page >= data.pages) return list;
	}
}

const { token } = await call('POST', '/auth/login', undefined, OWNER);

const clients = (await call('GET', '/clients', token)).clients;
for (const c of clients.filter((c) => SEEDER_CLIENT_CPFS.includes(c.cpf))) {
	await call('DELETE', `/clients/${c.id}`, token);
	console.log(`removed seeder client #${c.id}`);
}

let products = await allProducts(token);
for (const p of products.filter((p) => SEEDER_PRODUCTS.includes(p.item))) {
	await call('DELETE', `/products/${p.id}`, token);
	console.log(`removed seeder product ${p.item}`);
}

const geral = (await call('GET', '/stocks', token)).find((s) => s.name === 'Geral');
if (!geral) throw new Error('stock "Geral" not found: run the BratzCORE seeder first');

products = await allProducts(token);
for (const { stock, ...product } of PRODUCTS) {
	if (products.some((p) => p.item === product.item)) continue;
	const created = await call('POST', '/products', token, product);
	await call('POST', `/stocks/${geral.id}/products/${created.id}`, token, { quantity: stock });
	console.log(`created product ${product.item}`);
}

for (const client of CLIENTS) {
	if (clients.some((c) => c.cpf === client.cpf)) continue;
	await call('POST', '/clients', token, client);
	console.log(`created client ${client.name}`);
}

const final = await allProducts(token);
const finalClients = (await call('GET', '/clients', token)).clients;
const productId = (item) => final.find((p) => p.item === item).id;
const clientId = (cpf) => (cpf ? finalClients.find((c) => c.cpf === cpf).id : null);

const { token: cashierToken } = await call('POST', '/auth/login', undefined, CASHIER);
for (const sale of SALES) {
	await call('POST', '/finances/register-sell', cashierToken, {
		id: sale.id,
		payment_method: sale.payment_method,
		...(sale.received_value ? { received_value: sale.received_value } : {}),
		client_id: clientId(sale.client),
		items: sale.items.map(([item, quantity]) => ({ product_id: productId(item), quantity }))
	});
}

console.log(`done: ${final.length} products, ${finalClients.length} clients, ${SALES.length} example sales`);
