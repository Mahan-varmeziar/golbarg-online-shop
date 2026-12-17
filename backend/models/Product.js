const { readData, writeData } = require('../utils/fileHandler');
const { v4: uuidv4 } = require('uuid');

const PRODUCTS_FILE = 'Products.json';
const PORT = process.env.PORT || 6501;

const withFullImageUrls = (product) => {
	if (!product) return product;
	return {
		...product,
		images: (product.images || []).map((img) =>
			img.startsWith('http') ? img : `http://localhost:${PORT}${img}`
		),
	};
};

const getAllProducts = async ({ categoryId, search, minPrice, maxPrice } = {}) => {
	let products = await readData(PRODUCTS_FILE);

	if (categoryId) {
		products = products.filter((p) => p.categoryId === categoryId);
	}
	if (search) {
		const s = search.trim().toLowerCase();
		products = products.filter((p) => p.title.toLowerCase().includes(s));
	}
	if (minPrice) {
		products = products.filter((p) => (p.discountPrice || p.price) >= Number(minPrice));
	}
	if (maxPrice) {
		products = products.filter((p) => (p.discountPrice || p.price) <= Number(maxPrice));
	}

	return products.map(withFullImageUrls);
};

const getProductById = async (id) => {
	const products = await readData(PRODUCTS_FILE);
	const product = products.find((p) => p.id === id);
	return withFullImageUrls(product);
};

const createProduct = async (productData) => {
	const products = await readData(PRODUCTS_FILE);
	const newProduct = { id: uuidv4(), rating: 0, isNew: true, ...productData };
	products.push(newProduct);
	await writeData(PRODUCTS_FILE, products);
	return newProduct;
};

const updateProduct = async (id, updatedData) => {
	const products = await readData(PRODUCTS_FILE);
	const index = products.findIndex((p) => p.id === id);
	if (index === -1) return null;
	products[index] = { ...products[index], ...updatedData };
	await writeData(PRODUCTS_FILE, products);
	return products[index];
};

const deleteProduct = async (id) => {
	let products = await readData(PRODUCTS_FILE);
	const index = products.findIndex((p) => p.id === id);
	if (index === -1) return null;
	const deleted = products.splice(index, 1)[0];
	await writeData(PRODUCTS_FILE, products);
	return deleted;
};

const decreaseStock = async (id, qty) => {
	const products = await readData(PRODUCTS_FILE);
	const index = products.findIndex((p) => p.id === id);
	if (index === -1) return null;
	products[index].stock = Math.max(0, (products[index].stock || 0) - qty);
	await writeData(PRODUCTS_FILE, products);
	return products[index];
};

module.exports = {
	getAllProducts,
	getProductById,
	createProduct,
	updateProduct,
	deleteProduct,
	decreaseStock,
};
