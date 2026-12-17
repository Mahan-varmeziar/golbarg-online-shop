require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger/swagger.json');

const app = express();

app.use(cors());
app.use(express.json());

// Static files (product images, etc.)
app.use('/static', express.static(path.join(__dirname, 'public')));

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/product', require('./routes/product'));
app.use('/category', require('./routes/category'));
app.use('/cart', require('./routes/cart'));
app.use('/order', require('./routes/order'));
app.use('/user', require('./routes/user'));

// Swagger docs — must be registered BEFORE the catch-all 404 handler below,
// otherwise Express would always match the 404 handler first.
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => {
	res.send('به API فروشگاه لباس دخترانه خوش آمدید 🌸');
});

// 404 handler — always keep this LAST, after every other route
app.use((req, res) => {
	res.status(404).json({ message: 'مسیر مورد نظر یافت نشد' });
});

const PORT = process.env.PORT || 6501;

const startServer = (port) => {
	const server = app.listen(port, () => {
		console.log(`✅ Server running on http://localhost:${port}`);
		console.log(`📄 Swagger docs: http://localhost:${port}/api-docs`);
	});

	server.on('error', (err) => {
		if (err.code === 'EADDRINUSE') {
			console.log(`Port ${port} in use, trying ${+port + 1}...`);
			startServer(+port + 1);
		} else {
			console.error('Server error:', err);
		}
	});
};

startServer(PORT);
