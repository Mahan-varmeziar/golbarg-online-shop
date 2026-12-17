'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import styles from './page.module.css';
import { createOrder } from '@/services/orderService';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import Button from '@/components/common/Button';
import Loader from '@/components/common/Loader';

const schema = yup.object({
	receiverName: yup.string().required('نام گیرنده الزامی است'),
	receiverMobile: yup
		.string()
		.matches(/^09\d{9}$/, 'شماره موبایل معتبر نیست')
		.required('شماره موبایل الزامی است'),
	address: yup.string().min(10, 'آدرس را کامل‌تر وارد کنید').required('آدرس الزامی است'),
});

export default function CheckoutPage() {
	const router = useRouter();
	const { isAuthenticated, isReady } = useAuth();
	const { refreshCart } = useCart();
	const [paymentMethod, setPaymentMethod] = useState('cash_on_delivery');
	const [submitting, setSubmitting] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({ resolver: yupResolver(schema) });

	if (!isReady) return <Loader />;

	if (!isAuthenticated) {
		router.push('/login');
		return null;
	}

	const onSubmit = async (data) => {
		try {
			setSubmitting(true);
			const order = await createOrder({ ...data, paymentMethod });
			refreshCart();
			toast.success('سفارش شما با موفقیت ثبت شد 🎉');
			router.push('/orders');
		} catch (err) {
			toast.error(err?.response?.data?.message || 'خطا در ثبت سفارش');
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<div className={`container ${styles.wrap}`}>
			<h1>تکمیل خرید</h1>
			<form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
				<div className={styles.field}>
					<label>نام و نام خانوادگی گیرنده</label>
					<input {...register('receiverName')} placeholder="مثلاً: سارا احمدی" />
					{errors.receiverName && <p className={styles.error}>{errors.receiverName.message}</p>}
				</div>

				<div className={styles.field}>
					<label>شماره موبایل گیرنده</label>
					<input {...register('receiverMobile')} placeholder="09121234567" />
					{errors.receiverMobile && <p className={styles.error}>{errors.receiverMobile.message}</p>}
				</div>

				<div className={styles.field}>
					<label>آدرس کامل</label>
					<textarea {...register('address')} placeholder="استان، شهر، خیابان، پلاک، واحد..." />
					{errors.address && <p className={styles.error}>{errors.address.message}</p>}
				</div>

				<div className={styles.field}>
					<label>روش پرداخت</label>
					<div className={styles.paymentOptions}>
						<div
							className={`${styles.paymentOption} ${paymentMethod === 'cash_on_delivery' ? styles.active : ''}`}
							onClick={() => setPaymentMethod('cash_on_delivery')}
						>
							پرداخت در محل
						</div>
						<div
							className={`${styles.paymentOption} ${paymentMethod === 'online' ? styles.active : ''}`}
							onClick={() => setPaymentMethod('online')}
						>
							پرداخت آنلاین
						</div>
					</div>
				</div>

				<Button type="submit" block disabled={submitting}>
					{submitting ? 'در حال ثبت سفارش...' : 'ثبت نهایی سفارش'}
				</Button>
			</form>
		</div>
	);
}
