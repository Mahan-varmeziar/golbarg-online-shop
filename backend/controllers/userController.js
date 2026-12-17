const User = require('../models/User');

exports.getProfile = async (req, res) => {
	try {
		const user = await User.getUserById(req.user.id);
		if (!user) return res.status(404).json({ message: 'کاربر یافت نشد' });
		const { otpCode, otpExpires, ...safeUser } = user;
		res.json(safeUser);
	} catch (error) {
		res.status(500).json({ message: 'خطا در دریافت پروفایل', error: error.message });
	}
};

exports.updateProfile = async (req, res) => {
	try {
		const { firstName, lastName, address } = req.body;
		const updated = await User.updateUser(req.user.id, { firstName, lastName, address });
		if (!updated) return res.status(404).json({ message: 'کاربر یافت نشد' });
		const { otpCode, otpExpires, ...safeUser } = updated;
		res.json(safeUser);
	} catch (error) {
		res.status(500).json({ message: 'خطا در بروزرسانی پروفایل', error: error.message });
	}
};
