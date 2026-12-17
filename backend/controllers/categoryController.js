const Category = require('../models/Category');

exports.getCategories = async (req, res) => {
	try {
		const categories = await Category.getAllCategories();
		res.json(categories);
	} catch (error) {
		res.status(500).json({ message: 'خطا در دریافت دسته‌بندی‌ها', error: error.message });
	}
};

exports.getCategoryById = async (req, res) => {
	try {
		const category = await Category.getCategoryById(req.params.id);
		if (!category) return res.status(404).json({ message: 'دسته‌بندی یافت نشد' });
		res.json(category);
	} catch (error) {
		res.status(500).json({ message: 'خطا در دریافت دسته‌بندی', error: error.message });
	}
};

exports.createCategory = async (req, res) => {
	try {
		const newCategory = await Category.createCategory(req.body);
		res.status(201).json(newCategory);
	} catch (error) {
		res.status(500).json({ message: 'خطا در ایجاد دسته‌بندی', error: error.message });
	}
};

exports.updateCategory = async (req, res) => {
	try {
		const updated = await Category.updateCategory(req.params.id, req.body);
		if (!updated) return res.status(404).json({ message: 'دسته‌بندی یافت نشد' });
		res.json(updated);
	} catch (error) {
		res.status(500).json({ message: 'خطا در بروزرسانی دسته‌بندی', error: error.message });
	}
};

exports.deleteCategory = async (req, res) => {
	try {
		const deleted = await Category.deleteCategory(req.params.id);
		if (!deleted) return res.status(404).json({ message: 'دسته‌بندی یافت نشد' });
		res.json({ message: 'دسته‌بندی حذف شد' });
	} catch (error) {
		res.status(500).json({ message: 'خطا در حذف دسته‌بندی', error: error.message });
	}
};
