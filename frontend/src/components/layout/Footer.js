import styles from './Footer.module.css';

export default function Footer() {
	return (
		<footer className={styles.footer}>
			<div className={`container ${styles.grid}`}>
				<div className={styles.brand}>
					<h3>گلبرگ</h3>
					<p>
						فروشگاه اینترنتی پوشاک دخترانه با جدیدترین مدل‌ها و ارسال سریع به سراسر کشور.
					</p>
				</div>
				<div className={styles.col}>
					<h4>دسترسی سریع</h4>
					<a href="/products">همه محصولات</a>
					<a href="/cart">سبد خرید</a>
					<a href="/orders">سفارش‌های من</a>
				</div>
				<div className={styles.col}>
					<h4>راهنما</h4>
					<a href="#">شرایط بازگشت کالا</a>
					<a href="#">راهنمای خرید</a>
					<a href="#">حریم خصوصی</a>
				</div>
				<div className={styles.col}>
					<h4>ارتباط با ما</h4>
					<a href="#">تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</a>
					<a href="#">اینستاگرام</a>
				</div>
			</div>
			<p className={styles.bottom}>© {new Date().getFullYear()} فروشگاه گلبرگ — پروژه دانشجویی</p>
		</footer>
	);
}
