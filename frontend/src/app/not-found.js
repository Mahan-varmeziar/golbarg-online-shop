import Link from 'next/link';

export default function NotFound() {
	return (
		<div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
			<div style={{ fontSize: 48, marginBottom: 16 }}>🌸</div>
			<h1 style={{ fontSize: 22, marginBottom: 10 }}>صفحه مورد نظر یافت نشد</h1>
			<p style={{ color: 'var(--color-text-muted)', marginBottom: 24 }}>
				صفحه‌ای که دنبال آن هستید وجود ندارد یا جابه‌جا شده است.
			</p>
			<Link href="/" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
				بازگشت به صفحه اصلی
			</Link>
		</div>
	);
}
