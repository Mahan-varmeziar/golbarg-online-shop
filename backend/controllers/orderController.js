const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.createOrder = async (req, res) => {
	try {
		const { address, receiverName, receiverMobile, paymentMethod } = req.body;
		if (!address || !receiverName || !receiverMobile) {
			return res.status(400).json({ message: 'اطلاعات ارسال کامل نیست' });
		}

		const cart = await Cart.getCartByUser(req.user.id);
		if (!cart.items.length) return res.status(400).json({ message: 'سبد خرید شما خالی است' });

		let totalAmount = 0;
		const orderItems = [];
		for (const item of cart.items) {
			const product = await Product.getProductById(item.productId);
			if (!product) continue;
			const unitPrice = product.discountPrice || product.price;
			totalAmount += unitPrice * item.quantity;
			orderItems.push({
				productId: product.id,
				title: product.title,
				unitPrice,
				quantity: item.quantity,
				size: item.size,
				color: item.color,
			});
			await Product.decreaseStock(product.id, item.quantity);
		}

		const order = await Order.createOrder({
			userId: req.user.id,
			items: orderItems,
			totalAmount,
			address,
			receiverName,
			receiverMobile,
			paymentMethod: paymentMethod || 'cash_on_delivery',
		});

		await Cart.clearCart(req.user.id);

		res.status(201).json(order);
	} catch (error) {
		res.status(500).json({ message: 'خطا در ثبت سفارش', error: error.message });
	}
};

exports.getMyOrders = async (req, res) => {
	try {
		const orders = await Order.getOrdersByUser(req.user.id);
		res.json(orders);
	} catch (error) {
		res.status(500).json({ message: 'خطا در دریافت سفارش‌ها', error: error.message });
	}
};

exports.getOrderById = async (req, res) => {
	try {
		const order = await Order.getOrderById(req.params.id);
		if (!order || order.userId !== req.user.id) {
			return res.status(404).json({ message: 'سفارش یافت نشد' });
		}
		res.json(order);
	} catch (error) {
		res.status(500).json({ message: 'خطا در دریافت سفارش', error: error.message });
	}
};

exports.updateOrderStatus = async (req, res) => {
	try {
		const { status } = req.body;
		const updated = await Order.updateOrderStatus(req.params.id, status);
		if (!updated) return res.status(404).json({ message: 'سفارش یافت نشد' });
		res.json(updated);
	} catch (error) {
		res.status(500).json({ message: 'خطا در بروزرسانی سفارش', error: error.message });
	}
};
