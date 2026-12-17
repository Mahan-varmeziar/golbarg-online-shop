'use client';

import Link from 'next/link';
import styles from './Header.module.css';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function Header() {
	const { isAuthenticated, user } = useAuth();
	const { itemCount } = useCart();

	return (
		<header className={styles.header}>
			<div className={`container ${styles.inner}`}>
				<Link href="/" className={styles.logo}>
					گلبرگ
					<span>فروشگاه لباس دخترانه</span>
				</Link>

				<nav className={styles.nav}>
					<Link href="/">خانه</Link>
					<Link href="/products">محصولات</Link>
					<Link href="/products?categoryId=cat-1">مانتو</Link>
					<Link href="/products?categoryId=cat-2">شومیز</Link>
					<Link href="/products?categoryId=cat-6">کفش</Link>
				</nav>

				<div className={styles.actions}>
					<Link href="/cart" className={styles.iconBtn} aria-label="سبد خرید">
						🛍
						{itemCount > 0 && <span className={styles.badge}>{itemCount}</span>}
					</Link>

					{isAuthenticated ? (
						<Link href="/profile" className={styles.iconBtn} aria-label="پروفایل">
							👤
						</Link>
					) : (
						<Link href="/login" className={styles.loginBtn}>
							ورود
						</Link>
					)}
				</div>
			</div>
		</header>
	);
}
