import styles from './ProductGrid.module.css';
import ProductCard from './ProductCard';
import EmptyState from '@/components/common/EmptyState';

export default function ProductGrid({ products }) {
	if (!products?.length) {
		return <EmptyState icon="🔍" title="محصولی یافت نشد" description="فیلترها را تغییر دهید یا دوباره جستجو کنید." />;
	}

	return (
		<div className={styles.grid}>
			{products.map((p) => (
				<ProductCard key={p.id} product={p} />
			))}
		</div>
	);
}
