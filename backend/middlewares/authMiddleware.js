const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
	const authHeader = req.headers.authorization;
	const token = authHeader && authHeader.split(' ')[1];
	if (!token) return res.status(401).json({ message: 'دسترسی نیاز به ورود دارد' });

	jwt.verify(token, process.env.JWT_SECRET, (err, userData) => {
		if (err) return res.status(403).json({ message: 'نشست شما منقضی شده، دوباره وارد شوید' });
		req.user = userData;
		next();
	});
};
