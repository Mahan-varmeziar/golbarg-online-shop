import { Vazirmatn } from 'next/font/google';
import '@/styles/globals.css';
import Providers from './providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const vazirmatn = Vazirmatn({
	subsets: ['arabic'],
	variable: '--font-vazir',
	display: 'swap',
});

export const metadata = {
	title: 'گلبرگ | فروشگاه اینترنتی لباس دخترانه',
	description: 'خرید آنلاین مانتو، شومیز، دامن، شلوار و اکسسوری دخترانه با ارسال سریع',
};

export default function RootLayout({ children }) {
	return (
		<html lang="fa" dir="rtl" className={vazirmatn.variable}>
			<body>
				<Providers>
					<Header />
					<main style={{ minHeight: '70vh' }}>{children}</main>
					<Footer />
				</Providers>
			</body>
		</html>
	);
}
