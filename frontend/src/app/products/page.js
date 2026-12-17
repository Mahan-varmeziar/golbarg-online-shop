'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import styles from './page.module.css';
import { getProducts, getCategories } from '@/services/productService';
import ProductGrid from '@/components/product/ProductGrid';
import Loader from '@/components/common/Loader';

function ProductsContent() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const categoryId = searchParams.get('categoryId') || '';
	const [search, setSearch] = useState('');

	const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: getCategories });
	const { data: products, isLoading } = useQuery({
		queryKey: ['products', categoryId, search],
		queryFn: () => getProducts({ categoryId: categoryId || undefined, search: search || undefined }),
	});

	const selectCategory = (id) => {
		if (id) router.push(`/products?categoryId=${id}`);
		else router.push('/products');
	};

	const currentCategoryTitle = categories?.find((c) => c.id === categoryId)?.title;

	return (
		<div className={`container ${styles.wrap}`}>
			<aside className={styles.sidebar}>
				<h3>جستجو</h3>
				<input
					className={styles.searchBox}
					placeholder="نام محصول..."
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					style={{ marginBottom: 22 }}
				/>

				<h3>دسته‌بندی</h3>
				<div className={styles.catList}>
					<button className={!categoryId ? styles.active : ''} onClick={() => selectCategory('')}>
						همه محصولات
					</button>
					{categories?.map((cat) => (
						<button
							key={cat.id}
							className={categoryId === cat.id ? styles.active : ''}
							onClick={() => selectCategory(cat.id)}
						>
							{cat.title}
						</button>
					))}
				</div>
			</aside>

			<div>
				<div className={styles.topBar}>
					<h1>{currentCategoryTitle || 'همه محصولات'}</h1>
					<span className={styles.count}>{products?.length || 0} محصول</span>
				</div>
				{isLoading ? <Loader /> : <ProductGrid products={products} />}
			</div>
		</div>
	);
}

export default function ProductsPage() {
	return (
		<Suspense fallback={<Loader />}>
			<ProductsContent />
		</Suspense>
	);
}
