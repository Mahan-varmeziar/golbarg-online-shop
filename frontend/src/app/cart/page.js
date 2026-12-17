'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import styles from './page.module.css';
import { getCart, updateCartItem, removeFromCart } from '@/services/cartService';
import { useAuth } from '@/context/AuthContext';
import CartItem from '@/components/cart/CartItem';
import EmptyState from '@/components/common/EmptyState';
import Loader from '@/components/common/Loader';
import Button from '@/components/common/Button';
import { formatPrice } from '@/utils/format';

export default function CartPage() {
	const router = useRouter();
	const { isAuthenticated, isReady } = useAuth();
	const queryClient = useQueryClient();

	const { data: cart, isLoading } = useQuery({
		queryKey: ['cart'],
		queryFn: getCart,
		enabled: isReady && isAuthenticated,
	});

	const invalidate = () => queryClient.invalidateQueries(['cart']);

	const handleUpdateQty = async (item, newQty) => {
		try {
			await updateCartItem({
				productId: item.productId,
				size: item.size,
				color: item.color,
				quantity: newQty,
			});
			invalidate();
		} catch (err) {
			toast.error('خطا در بروزرسانی سبد خرید');
		}
	};

	const handleRemove = async (item) => {
		try {
			await removeFromCart({ productId: item.productId, size: item.size, color: item.color });
			invalidate();
			toast.info('کالا از سبد خرید حذف شد');
		} catch (err) {
			toast.error('خطا در حذف کالا');
		}
	};

	if (!isReady) return <Loader />;

	if (!isAuthenticated) {
		return (
			<div className="container">
				<EmptyState
					icon="🔐"
					title="ابتدا وارد شوید"
					description="برای مشاهده سبد خرید باید وارد حساب کاربری خود شوید."
					action={
						<Link href="/login">
							<Button>ورود به حساب</Button>
						</Link>
					}
				/>
			</div>
		);
	}

	if (isLoading) return <Loader />;

	const items = cart?.items || [];
	const total = items.reduce((sum, i) => {
		const unitPrice = i.product?.discountPrice || i.product?.price || 0;
		return sum + unitPrice * i.quantity;
	}, 0);

	if (!items.length) {
		return (
			<div className="container">
				<EmptyState
					icon="🛍"
					title="سبد خرید شما خالی است"
					description="محصولات مورد علاقه‌تان را به سبد خرید اضافه کنید."
					action={
						<Link href="/products">
							<Button>مشاهده محصولات</Button>
						</Link>
					}
				/>
			</div>
		);
	}

	return (
		<div className={`container ${styles.wrap}`}>
			<div>
				<h1 className={styles.title}>سبد خرید</h1>
				<div className={styles.list}>
					{items.map((item, idx) => (
						<CartItem
							key={`${item.productId}-${item.size}-${item.color}-${idx}`}
							item={item}
							onUpdateQty={handleUpdateQty}
							onRemove={handleRemove}
						/>
					))}
				</div>
			</div>

			<div className={styles.summary}>
				<h3>خلاصه سفارش</h3>
				<div className={styles.row}>
					<span>تعداد کالا</span>
					<span>{items.reduce((s, i) => s + i.quantity, 0)}</span>
				</div>
				<div className={styles.row}>
					<span>هزینه ارسال</span>
					<span>رایگان</span>
				</div>
				<div className={styles.totalRow}>
					<span>مبلغ قابل پرداخت</span>
					<span>{formatPrice(total)}</span>
				</div>
				<Button block onClick={() => router.push('/checkout')}>
					ادامه فرآیند خرید
				</Button>
			</div>
		</div>
	);
}
