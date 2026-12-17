const User = require('../models/User');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret_key';

// Step 1: Send OTP to mobile number (creates user if not exists)
exports.sendOtp = async (req, res) => {
	const { mobile } = req.body;
	if (!mobile || !/^09\d{9}$/.test(mobile)) {
		return res.status(400).json({ message: 'شماره موبایل معتبر نیست' });
	}

	try {
		const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
		let user = await User.getUserByMobile(mobile);

		if (!user) {
			user = await User.createUser({ mobile, otpCode, otpExpires: Date.now() + 2 * 60 * 1000 });
		} else {
			user = await User.updateUser(user.id, {
				otpCode,
				otpExpires: Date.now() + 2 * 60 * 1000,
			});
		}

		// در پروژه واقعی اینجا باید پیامک ارسال شود؛ برای تست کد در پاسخ برگردانده می‌شود
		console.log(`OTP for ${mobile}: ${otpCode}`);

		res.json({ message: 'کد تایید ارسال شد', devCode: otpCode });
	} catch (error) {
		res.status(500).json({ message: 'خطا در ارسال کد تایید', error: error.message });
	}
};

// Step 2: Verify OTP and issue tokens
exports.checkOtp = async (req, res) => {
	const { mobile, code } = req.body;
	if (!mobile || !code) {
		return res.status(400).json({ message: 'شماره موبایل و کد الزامی است' });
	}

	try {
		const user = await User.getUserByMobile(mobile);
		if (!user) return res.status(400).json({ message: 'کاربری با این شماره یافت نشد' });

		if (user.otpCode !== code || Date.now() > user.otpExpires) {
			return res.status(400).json({ message: 'کد وارد شده نامعتبر یا منقضی شده است' });
		}

		await User.updateUser(user.id, { otpCode: null, otpExpires: null });

		const accessToken = jwt.sign({ id: user.id, mobile: user.mobile }, JWT_SECRET, {
			expiresIn: process.env.JWT_EXPIRES_IN || '1h',
		});
		const refreshToken = jwt.sign({ id: user.id, mobile: user.mobile }, JWT_SECRET, {
			expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
		});

		res.json({
			accessToken,
			refreshToken,
			user: {
				id: user.id,
				mobile: user.mobile,
				firstName: user.firstName,
				lastName: user.lastName,
			},
		});
	} catch (error) {
		res.status(500).json({ message: 'خطا در بررسی کد تایید', error: error.message });
	}
};

exports.refreshToken = (req, res) => {
	const { refreshToken } = req.body;
	if (!refreshToken) return res.status(400).json({ message: 'دوباره وارد شوید' });

	jwt.verify(refreshToken, JWT_SECRET, (err, userData) => {
		if (err) return res.status(403).json({ message: 'دوباره وارد شوید' });

		const accessToken = jwt.sign(
			{ id: userData.id, mobile: userData.mobile },
			JWT_SECRET,
			{ expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
		);
		res.json({ accessToken });
	});
};
