'use client';

import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

export default function Providers({ children }) {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: { retry: 1, refetchOnWindowFocus: false, staleTime: 30 * 1000 },
				},
			})
	);

	return (
		<QueryClientProvider client={queryClient}>
			<AuthProvider>
				<CartProvider>
					{children}
					<ToastContainer rtl position="top-left" autoClose={2500} />
				</CartProvider>
			</AuthProvider>
		</QueryClientProvider>
	);
}
