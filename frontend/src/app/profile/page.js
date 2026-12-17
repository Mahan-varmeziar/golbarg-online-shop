'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import styles from './page.module.css';
import { getProfile, updateProfile } from '@/services/userService';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/common/Button';
import Loader from '@/components/common/Loader';

export default function ProfilePage() {
	const router = useRouter();
	const { isAuthenticated, isReady, logout } = useAuth();
	const [form, setForm] = useState({ firstName: '', lastName: '', address: '' });
	const [saving, setSaving] = useState(false);

	const { data: profile, isLoading } = useQuery({
		queryKey: ['profile'],
		queryFn: getProfile,
		enabled: isReady && isAuthenticated,
	});

	useEffect(() => {
		if (profile) {
			setForm({
				firstName: profile.firstName || '',
				lastName: profile.lastName || '',
				address: profile.address || '',
			});
		}
	}, [profile]);

	if (!isReady) return <Loader />;

	if (!isAuthenticated) {
		router.push('/login');
		return null;
	}

	const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

	const handleSave = async (e) => {
		e.preventDefault();
		try {
			setSaving(true);
			await updateProfile(form);
			toast.success('پروفایل بروزرسانی شد');
		} catch (err) {
			toast.error('خطا در بروزرسانی پروفایل');
		} finally {
			setSaving(false);
		}
	};

	const handleLogout = () => {
		logout();
		router.push('/');
	};

	if (isLoading) return <Loader />;

	return (
		<div className={`container ${styles.wrap}`}>
			<h1>پروفایل من</h1>
			<form className={styles.form} onSubmit={handleSave}>
				<div className={styles.field}>
					<label>شماره موبایل</label>
					<input value={profile?.mobile || ''} disabled />
				</div>
				<div className={styles.field}>
					<label>نام</label>
					<input name="firstName" value={form.firstName} onChange={handleChange} />
				</div>
				<div className={styles.field}>
					<label>نام خانوادگی</label>
					<input name="lastName" value={form.lastName} onChange={handleChange} />
				</div>
				<div className={styles.field}>
					<label>آدرس</label>
					<textarea name="address" value={form.address} onChange={handleChange} rows={3} />
				</div>
				<Button type="submit" disabled={saving}>
					{saving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
				</Button>
			</form>
			<button className={styles.logoutBtn} onClick={handleLogout}>
				خروج از حساب کاربری
			</button>
		</div>
	);
}
