'use client';

import Image from 'next/image';
import styles from './CartItem.module.css';
import { formatPrice } from '@/utils/format';

export default function CartItem({ item, onUpdateQty, onRemove }) {
	const product = item.product;
	if (!product) return null;
	const unitPrice = product.discountPrice || product.price;

	return (
		<div className={styles.item}>
			<div className={styles.imageWrap}>
				{product.images?.[0] && (
					<Image src={product.images[0]} alt={product.title} fill style={{ objectFit: 'cover' }} />
				)}
			</div>
			<div className={styles.info}>
				<div className={styles.title}>{product.title}</div>
				<div className={styles.meta}>
					{item.color && <span>رنگ: {item.color}</span>}
					{item.size && <span>سایز: {item.size}</span>}
				</div>
				<div className={styles.bottomRow}>
					<div className={styles.qty}>
						<button className={styles.qtyBtn} onClick={() => onUpdateQty(item, item.quantity - 1)}>
							−
						</button>
						<span>{item.quantity}</span>
						<button className={styles.qtyBtn} onClick={() => onUpdateQty(item, item.quantity + 1)}>
							+
						</button>
					</div>
					<span className={styles.price}>{formatPrice(unitPrice * item.quantity)}</span>
				</div>
				<button className={styles.removeBtn} onClick={() => onRemove(item)}>
					حذف از سبد خرید
				</button>
			</div>
		</div>
	);
}
