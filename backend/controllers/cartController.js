const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.getCart = async (req, res) => {
	try {
		const cart = await Cart.getCartByUser(req.user.id);
		const items = await Promise.all(
			cart.items.map(async (item) => {
				const product = await Product.getProductById(item.productId);
				return { ...item, product };
			})
		);
		res.json({ ...cart, items });
	} catch (error) {
		res.status(500).json({ message: 'خطا در دریافت سبد خرید', error: error.message });
	}
};

exports.addToCart = async (req, res) => {
	try {
		const { productId, quantity = 1, size, color } = req.body;
		if (!productId) return res.status(400).json({ message: 'شناسه محصول الزامی است' });

		const product = await Product.getProductById(productId);
		if (!product) return res.status(404).json({ message: 'محصول یافت نشد' });

		const cart = await Cart.getCartByUser(req.user.id);
		const existingIndex = cart.items.findIndex(
			(i) => i.productId === productId && i.size === size && i.color === color
		);

		if (existingIndex > -1) {
			cart.items[existingIndex].quantity += quantity;
		} else {
			cart.items.push({ productId, quantity, size, color });
		}

		const updated = await Cart.saveCart(req.user.id, cart.items);
		res.json(updated);
	} catch (error) {
		res.status(500).json({ message: 'خطا در افزودن به سبد خرید', error: error.message });
	}
};

exports.updateCartItem = async (req, res) => {
	try {
		const { productId, size, color, quantity } = req.body;
		const cart = await Cart.getCartByUser(req.user.id);
		const index = cart.items.findIndex(
			(i) => i.productId === productId && i.size === size && i.color === color
		);
		if (index === -1) return res.status(404).json({ message: 'این کالا در سبد خرید نیست' });

		if (quantity <= 0) {
			cart.items.splice(index, 1);
		} else {
			cart.items[index].quantity = quantity;
		}

		const updated = await Cart.saveCart(req.user.id, cart.items);
		res.json(updated);
	} catch (error) {
		res.status(500).json({ message: 'خطا در بروزرسانی سبد خرید', error: error.message });
	}
};

exports.removeFromCart = async (req, res) => {
	try {
		const { productId, size, color } = req.body;
		const cart = await Cart.getCartByUser(req.user.id);
		const items = cart.items.filter(
			(i) => !(i.productId === productId && i.size === size && i.color === color)
		);
		const updated = await Cart.saveCart(req.user.id, items);
		res.json(updated);
	} catch (error) {
		res.status(500).json({ message: 'خطا در حذف از سبد خرید', error: error.message });
	}
};

exports.clearCart = async (req, res) => {
	try {
		const updated = await Cart.clearCart(req.user.id);
		res.json(updated);
	} catch (error) {
		res.status(500).json({ message: 'خطا در خالی کردن سبد خرید', error: error.message });
	}
};
