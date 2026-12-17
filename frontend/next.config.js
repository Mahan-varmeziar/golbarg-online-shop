/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{ protocol: 'http', hostname: 'localhost', port: '6501' },
			{ protocol: 'http', hostname: 'localhost', port: '6502' },
		],
	},
};

module.exports = nextConfig;
