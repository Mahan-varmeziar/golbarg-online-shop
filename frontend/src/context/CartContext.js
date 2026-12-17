'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getCart } from '@/services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
	const { isAuthenticated, isReady } = useAuth();
	const queryClient = useQueryClient();

	const { data: cart } = useQuery({
		queryKey: ['cart'],
		queryFn: getCart,
		enabled: isReady && isAuthenticated,
		initialData: { items: [] },
	});

	const refreshCart = useCallback(() => {
		queryClient.invalidateQueries(['cart']);
	}, [queryClient]);

	const itemCount = (cart?.items || []).reduce((sum, i) => sum + i.quantity, 0);

	return (
		<CartContext.Provider value={{ cart: cart || { items: [] }, itemCount, refreshCart }}>
			{children}
		</CartContext.Provider>
	);
}

export const useCart = () => useContext(CartContext);
