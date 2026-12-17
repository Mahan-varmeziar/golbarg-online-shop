const { readData, writeData } = require('../utils/fileHandler');
const { v4: uuidv4 } = require('uuid');

const USERS_FILE = 'Users.json';

const getAllUsers = async () => {
	return await readData(USERS_FILE);
};

const getUserById = async (id) => {
	const users = await readData(USERS_FILE);
	return users.find((u) => u.id === id);
};

const getUserByMobile = async (mobile) => {
	const users = await readData(USERS_FILE);
	return users.find((u) => u.mobile === mobile);
};

const createUser = async (userData) => {
	const users = await readData(USERS_FILE);

	if (users.some((u) => u.mobile === userData.mobile)) {
		throw new Error('این شماره موبایل قبلاً ثبت شده است');
	}

	const newUser = {
		id: uuidv4(),
		firstName: '',
		lastName: '',
		address: '',
		otpCode: null,
		otpExpires: null,
		createdAt: new Date().toISOString(),
		...userData,
	};
	users.push(newUser);
	await writeData(USERS_FILE, users);
	return newUser;
};

const updateUser = async (id, updatedData) => {
	const users = await readData(USERS_FILE);
	const index = users.findIndex((u) => u.id === id);
	if (index === -1) return null;

	if (updatedData.mobile && updatedData.mobile !== users[index].mobile) {
		if (users.some((u) => u.mobile === updatedData.mobile)) {
			throw new Error('این شماره موبایل قبلاً ثبت شده است');
		}
	}

	users[index] = { ...users[index], ...updatedData };
	await writeData(USERS_FILE, users);
	return users[index];
};

const deleteUser = async (id) => {
	let users = await readData(USERS_FILE);
	const index = users.findIndex((u) => u.id === id);
	if (index === -1) return null;
	const deleted = users.splice(index, 1)[0];
	await writeData(USERS_FILE, users);
	return deleted;
};

module.exports = {
	getAllUsers,
	getUserById,
	getUserByMobile,
	createUser,
	updateUser,
	deleteUser,
};
