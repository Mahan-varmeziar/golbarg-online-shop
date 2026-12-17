const { readData, writeData } = require('../utils/fileHandler');
const { v4: uuidv4 } = require('uuid');

const CATEGORIES_FILE = 'Categories.json';

const getAllCategories = async () => {
	return await readData(CATEGORIES_FILE);
};

const getCategoryById = async (id) => {
	const categories = await readData(CATEGORIES_FILE);
	return categories.find((c) => c.id === id);
};

const createCategory = async (data) => {
	const categories = await readData(CATEGORIES_FILE);
	const newCategory = { id: uuidv4(), ...data };
	categories.push(newCategory);
	await writeData(CATEGORIES_FILE, categories);
	return newCategory;
};

const updateCategory = async (id, data) => {
	const categories = await readData(CATEGORIES_FILE);
	const index = categories.findIndex((c) => c.id === id);
	if (index === -1) return null;
	categories[index] = { ...categories[index], ...data };
	await writeData(CATEGORIES_FILE, categories);
	return categories[index];
};

const deleteCategory = async (id) => {
	let categories = await readData(CATEGORIES_FILE);
	const index = categories.findIndex((c) => c.id === id);
	if (index === -1) return null;
	const deleted = categories.splice(index, 1)[0];
	await writeData(CATEGORIES_FILE, categories);
	return deleted;
};

module.exports = {
	getAllCategories,
	getCategoryById,
	createCategory,
	updateCategory,
	deleteCategory,
};
