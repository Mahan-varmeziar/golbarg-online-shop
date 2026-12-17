'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import styles from './page.module.css';
import { getProductById } from '@/services/productService';
import { addToCart } from '@/services/cartService';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import Loader from '@/components/common/Loader';
import Button from '@/components/common/Button';
import { formatPrice } from '@/utils/format';

export default function ProductDetailPage() {
	const { id } = useParams();
	const router = useRouter();
	const { isAuthenticated } = useAuth();
	const { refreshCart } = useCart();

	const [size, setSize] = useState('');
	const [color, setColor] = useState('');
	const [quantity, setQuantity] = useState(1);
	const [submitting, setSubmitting] = useState(false);

	const { data: product, isLoading } = useQuery({
		queryKey: ['product', id],
		queryFn: () => getProductById(id),
		onSuccess: (data) => {
			if (data?.sizes?.length) setSize((s) => s || data.sizes[0]);
			if (data?.colors?.length) setColor((c) => c || data.colors[0]);
		},
	});

	if (isLoading) return <Loader />;
	if (!product) return <div className="container">محصول یافت نشد.</div>;

	const hasDiscount = product.discountPrice && product.discountPrice < product.price;

	const handleAddToCart = async () => {
		if (!isAuthenticated) {
			toast.info('برای افزودن به سبد خرید ابتدا وارد شوید');
			router.push('/login');
			return;
		}
		try {
			setSubmitting(true);
			await addToCart({ productId: product.id, quantity, size, color });
			refreshCart();
			toast.success('به سبد خرید اضافه شد 🌸');
		} catch (err) {
			toast.error(err?.response?.data?.message || 'خطا در افزودن به سبد خرید');
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<div className={`container ${styles.wrap}`}>
			<div className={styles.gallery}>
				{product.images?.[0] && (
					<Image src={product.images[0]} alt={product.title} fill style={{ objectFit: 'cover' }} />
				)}
			</div>

			<div className={styles.info}>
				<h1>{product.title}</h1>

				<div className={styles.priceRow}>
					<span className={styles.price}>{formatPrice(product.discountPrice || product.price)}</span>
					{hasDiscount && <span className={styles.oldPrice}>{formatPrice(product.price)}</span>}
				</div>

				<p className={styles.description}>{product.description}</p>

				{product.colors?.length > 0 && (
					<div className={styles.optionGroup}>
						<h4>رنگ</h4>
						<div className={styles.optionList}>
							{product.colors.map((c) => (
								<button
									key={c}
									className={`${styles.optionBtn} ${color === c ? styles.active : ''}`}
									onClick={() => setColor(c)}
								>
									{c}
								</button>
							))}
						</div>
					</div>
				)}

				{product.sizes?.length > 0 && (
					<div className={styles.optionGroup}>
						<h4>سایز</h4>
						<div className={styles.optionList}>
							{product.sizes.map((s) => (
								<button
									key={s}
									className={`${styles.optionBtn} ${size === s ? styles.active : ''}`}
									onClick={() => setSize(s)}
								>
									{s}
								</button>
							))}
						</div>
					</div>
				)}

				<div className={styles.qtyRow}>
					<div className={styles.qty}>
						<button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
						<span>{quantity}</span>
						<button onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}>+</button>
					</div>
					<span className={styles.stock}>
						{product.stock > 0 ? `${product.stock} عدد موجود` : 'ناموجود'}
					</span>
				</div>

				<Button block disabled={submitting || product.stock === 0} onClick={handleAddToCart}>
					{submitting ? 'در حال افزودن...' : 'افزودن به سبد خرید'}
				</Button>
			</div>
		</div>
	);
}
