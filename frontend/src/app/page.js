'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import styles from './page.module.css';
import { getProducts, getCategories } from '@/services/productService';
import ProductGrid from '@/components/product/ProductGrid';
import Loader from '@/components/common/Loader';
import Button from '@/components/common/Button';

const categoryIcons = {
	manto: '🧥',
	shomiz: '👚',
	daman: '👗',
	shalvar: '👖',
	accessory: '👜',
	kafsh: '👟',
};

export default function HomePage() {
	const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: getCategories });
	const { data: products, isLoading } = useQuery({ queryKey: ['products'], queryFn: () => getProducts() });

	const newProducts = products?.filter((p) => p.isNew).slice(0, 8) || [];

	return (
		<>
			<section className={styles.hero}>
				<div className={`container ${styles.heroInner}`}>
					<div className={styles.heroText}>
						<h1>
							استایل رو با <span>گلبرگ</span> بساز
						</h1>
						<p>
							جدیدترین مدل‌های مانتو، شومیز، دامن و اکسسوری دخترانه با کیفیت عالی و ارسال سریع به سراسر ایران.
						</p>
						<Link href="/products">
							<Button>مشاهده محصولات</Button>
						</Link>
					</div>
					<div className={styles.heroImage}>👗</div>
				</div>
			</section>

			<section className={`container ${styles.section}`}>
				<div className={styles.sectionHead}>
					<h2>دسته‌بندی‌ها</h2>
				</div>
				<div className={styles.categoryGrid}>
					{categories?.map((cat) => (
						<Link key={cat.id} href={`/products?categoryId=${cat.id}`} className={styles.categoryCard}>
							<div className={styles.categoryIcon}>{categoryIcons[cat.slug] || '🛍'}</div>
							<span>{cat.title}</span>
						</Link>
					))}
				</div>
			</section>

			<section className={`container ${styles.section}`}>
				<div className={styles.sectionHead}>
					<h2>جدیدترین محصولات</h2>
					<Link href="/products">مشاهده همه ←</Link>
				</div>
				{isLoading ? <Loader /> : <ProductGrid products={newProducts} />}
			</section>

			<section className={`container ${styles.section}`}>
				<div className={styles.perks}>
					<div className={styles.perk}>
						<div className={styles.icon}>🚚</div>
						<h4>ارسال سریع</h4>
						<p>ارسال به سراسر کشور طی ۱ تا ۳ روز کاری</p>
					</div>
					<div className={styles.perk}>
						<div className={styles.icon}>↩️</div>
						<h4>۷ روز ضمانت بازگشت</h4>
						<p>در صورت نارضایتی، بازگشت کالا رایگان است</p>
					</div>
					<div className={styles.perk}>
						<div className={styles.icon}>🔒</div>
						<h4>پرداخت امن</h4>
						<p>درگاه پرداخت مطمئن و رمزنگاری‌شده</p>
					</div>
				</div>
			</section>
		</>
	);
}
