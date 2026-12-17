'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import styles from './page.module.css';
import { sendOtp, checkOtp } from '@/services/authService';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/common/Button';

export default function LoginPage() {
	const router = useRouter();
	const { login } = useAuth();

	const [step, setStep] = useState('mobile'); // mobile | code
	const [mobile, setMobile] = useState('');
	const [code, setCode] = useState('');
	const [devHint, setDevHint] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const handleSendOtp = async (e) => {
		e.preventDefault();
		setError('');
		if (!/^09\d{9}$/.test(mobile)) {
			setError('شماره موبایل معتبر نیست');
			return;
		}
		try {
			setLoading(true);
			const res = await sendOtp(mobile);
			setDevHint(res.devCode ? `کد تست: ${res.devCode}` : '');
			setStep('code');
			toast.success('کد تایید ارسال شد');
		} catch (err) {
			setError(err?.response?.data?.message || 'خطا در ارسال کد');
		} finally {
			setLoading(false);
		}
	};

	const handleVerify = async (e) => {
		e.preventDefault();
		setError('');
		if (code.length !== 6) {
			setError('کد تایید باید ۶ رقم باشد');
			return;
		}
		try {
			setLoading(true);
			const data = await checkOtp(mobile, code);
			login(data);
			toast.success('خوش آمدید! 🌸');
			router.push('/');
		} catch (err) {
			setError(err?.response?.data?.message || 'کد وارد شده نامعتبر است');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className={`container ${styles.wrap}`}>
			<div className={styles.card}>
				<div className={styles.icon}>🌸</div>

				{step === 'mobile' ? (
					<>
						<h1>ورود به گلبرگ</h1>
						<p>شماره موبایل خود را وارد کنید تا کد تایید برایتان ارسال شود.</p>
						<form onSubmit={handleSendOtp}>
							<div className={styles.field}>
								<label>شماره موبایل</label>
								<input
									value={mobile}
									onChange={(e) => setMobile(e.target.value)}
									placeholder="09121234567"
									inputMode="numeric"
									maxLength={11}
								/>
								{error && <p className={styles.error}>{error}</p>}
							</div>
							<Button type="submit" block disabled={loading}>
								{loading ? 'در حال ارسال...' : 'دریافت کد تایید'}
							</Button>
						</form>
					</>
				) : (
					<>
						<h1>کد تایید را وارد کنید</h1>
						<p>کد ۶ رقمی ارسال‌شده به {mobile} را وارد نمایید.</p>
						<form onSubmit={handleVerify}>
							<div className={styles.field}>
								<label>کد تایید</label>
								<input
									value={code}
									onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
									placeholder="——————"
									inputMode="numeric"
									maxLength={6}
								/>
								{error && <p className={styles.error}>{error}</p>}
							</div>
							<Button type="submit" block disabled={loading}>
								{loading ? 'در حال بررسی...' : 'ورود'}
							</Button>
						</form>
						<button className={styles.resend} onClick={() => setStep('mobile')}>
							ویرایش شماره موبایل
						</button>
						{devHint && <div className={styles.devHint}>{devHint} (فقط برای تست نمایش داده می‌شود)</div>}
					</>
				)}
			</div>
		</div>
	);
}
