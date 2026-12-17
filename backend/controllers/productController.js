const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
	try {
		const { categoryId, search, minPrice, maxPrice } = req.query;
		const products = await Product.getAllProducts({ categoryId, search, minPrice, maxPrice });
		res.json(products);
	} catch (error) {
		res.status(500).json({ message: 'خطا در دریافت محصولات', error: error.message });
	}
};

exports.getProductById = async (req, res) => {
	try {
		const product = await Product.getProductById(req.params.id);
		if (!product) return res.status(404).json({ message: 'محصول یافت نشد' });
		res.json(product);
	} catch (error) {
		res.status(500).json({ message: 'خطا در دریافت محصول', error: error.message });
	}
};

exports.createProduct = async (req, res) => {
	try {
		const newProduct = await Product.createProduct(req.body);
		res.status(201).json(newProduct);
	} catch (error) {
		res.status(500).json({ message: 'خطا در ایجاد محصول', error: error.message });
	}
};

exports.updateProduct = async (req, res) => {
	try {
		const updated = await Product.updateProduct(req.params.id, req.body);
		if (!updated) return res.status(404).json({ message: 'محصول یافت نشد' });
		res.json(updated);
	} catch (error) {
		res.status(500).json({ message: 'خطا در بروزرسانی محصول', error: error.message });
	}
};

exports.deleteProduct = async (req, res) => {
	try {
		const deleted = await Product.deleteProduct(req.params.id);
		if (!deleted) return res.status(404).json({ message: 'محصول یافت نشد' });
		res.json({ message: 'محصول حذف شد' });
	} catch (error) {
		res.status(500).json({ message: 'خطا در حذف محصول', error: error.message });
	}
};
