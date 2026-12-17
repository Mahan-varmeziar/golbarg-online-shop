const jwt = require('jsonwebtoken');

// Attaches req.user if a valid token is present, but does not block the request otherwise.
module.exports = (req, res, next) => {
	const authHeader = req.headers.authorization;
	const token = authHeader && authHeader.split(' ')[1];
	if (!token) return next();

	jwt.verify(token, process.env.JWT_SECRET, (err, userData) => {
		if (!err) req.user = userData;
		next();
	});
};
