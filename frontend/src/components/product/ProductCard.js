import Link from 'next/link';
import Image from 'next/image';
import styles from './ProductCard.module.css';
import { formatPrice } from '@/utils/format';

export default function ProductCard({ product }) {
	const hasDiscount = product.discountPrice && product.discountPrice < product.price;
	const image = product.images?.[0];

	return (
		<Link href={`/products/${product.id}`} className={styles.card}>
			<div className={styles.imageWrap}>
				{image && (
					<Image
						src={image}
						alt={product.title}
						fill
						sizes="(max-width: 768px) 50vw, 25vw"
						style={{ objectFit: 'cover' }}
					/>
				)}
				{product.isNew && <span className={styles.badge}>جدید</span>}
				{hasDiscount && <span className={styles.discountBadge}>تخفیف</span>}
			</div>
			<div className={styles.body}>
				<h3 className={styles.title}>{product.title}</h3>
				<div className={styles.priceRow}>
					<span className={styles.price}>{formatPrice(product.discountPrice || product.price)}</span>
					{hasDiscount && <span className={styles.oldPrice}>{formatPrice(product.price)}</span>}
				</div>
			</div>
		</Link>
	);
}
