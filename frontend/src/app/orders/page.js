'use client';

import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import styles from './page.module.css';
import { getMyOrders } from '@/services/orderService';
import { useAuth } from '@/context/AuthContext';
import Loader from '@/components/common/Loader';
import EmptyState from '@/components/common/EmptyState';
import { formatPrice } from '@/utils/format';

const statusLabels = {
	pending: 'در انتظار پردازش',
	paid: 'پرداخت شده',
	shipped: 'ارسال شده',
	delivered: 'تحویل داده شده',
	cancelled: 'لغو شده',
};

export default function OrdersPage() {
	const router = useRouter();
	const { isAuthenticated, isReady } = useAuth();

	const { data: orders, isLoading } = useQuery({
		queryKey: ['orders'],
		queryFn: getMyOrders,
		enabled: isReady && isAuthenticated,
	});

	if (!isReady) return <Loader />;

	if (!isAuthenticated) {
		router.push('/login');
		return null;
	}

	if (isLoading) return <Loader />;

	if (!orders?.length) {
		return (
			<div className="container">
				<EmptyState icon="📦" title="هنوز سفارشی ثبت نکرده‌اید" description="بعد از خرید، سفارش‌هایتان اینجا نمایش داده می‌شود." />
			</div>
		);
	}

	return (
		<div className={`container ${styles.wrap}`}>
			<h1>سفارش‌های من</h1>
			{orders.map((order) => (
				<div key={order.id} className={styles.orderCard}>
					<div className={styles.orderHead}>
						<span className={styles.orderId}>
							شماره سفارش: {order.id.slice(0, 8)} — {new Date(order.createdAt).toLocaleDateString('fa-IR')}
						</span>
						<span className={styles.status}>{statusLabels[order.status] || order.status}</span>
					</div>
					{order.items.map((item, idx) => (
						<div key={idx} className={styles.itemRow}>
							<span>
								{item.title} × {item.quantity}
								{item.size ? ` (سایز ${item.size})` : ''}
							</span>
							<span>{formatPrice(item.unitPrice * item.quantity)}</span>
						</div>
					))}
					<div className={styles.total}>
						<span>مبلغ کل</span>
						<span>{formatPrice(order.totalAmount)}</span>
					</div>
				</div>
			))}
		</div>
	);
}
