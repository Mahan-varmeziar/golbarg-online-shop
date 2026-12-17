const { readData, writeData } = require('../utils/fileHandler');

const CART_FILE = 'Cart.json';

// Each cart record: { userId, items: [{ productId, quantity, size, color }] }

const getCartByUser = async (userId) => {
	const carts = await readData(CART_FILE);
	return carts.find((c) => c.userId === userId) || { userId, items: [] };
};

const saveCart = async (userId, items) => {
	const carts = await readData(CART_FILE);
	const index = carts.findIndex((c) => c.userId === userId);
	const updated = { userId, items };
	if (index === -1) {
		carts.push(updated);
	} else {
		carts[index] = updated;
	}
	await writeData(CART_FILE, carts);
	return updated;
};

const clearCart = async (userId) => {
	return await saveCart(userId, []);
};

module.exports = {
	getCartByUser,
	saveCart,
	clearCart,
};
