const { readData, writeData } = require('../utils/fileHandler');
const { v4: uuidv4 } = require('uuid');

const ORDERS_FILE = 'Orders.json';

const getOrdersByUser = async (userId) => {
	const orders = await readData(ORDERS_FILE);
	return orders.filter((o) => o.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
};

const getOrderById = async (id) => {
	const orders = await readData(ORDERS_FILE);
	return orders.find((o) => o.id === id);
};

const createOrder = async (orderData) => {
	const orders = await readData(ORDERS_FILE);
	const newOrder = {
		id: uuidv4(),
		status: 'pending', // pending | paid | shipped | delivered | cancelled
		createdAt: new Date().toISOString(),
		...orderData,
	};
	orders.push(newOrder);
	await writeData(ORDERS_FILE, orders);
	return newOrder;
};

const updateOrderStatus = async (id, status) => {
	const orders = await readData(ORDERS_FILE);
	const index = orders.findIndex((o) => o.id === id);
	if (index === -1) return null;
	orders[index].status = status;
	await writeData(ORDERS_FILE, orders);
	return orders[index];
};

module.exports = {
	getOrdersByUser,
	getOrderById,
	createOrder,
	updateOrderStatus,
};
