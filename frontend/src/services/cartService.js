import api from './api';

export const getCart = () => api.get('/cart').then((r) => r.data);

export const addToCart = (payload) => api.post('/cart/add', payload).then((r) => r.data);

export const updateCartItem = (payload) => api.put('/cart/update', payload).then((r) => r.data);

export const removeFromCart = (payload) => api.post('/cart/remove', payload).then((r) => r.data);

export const clearCart = () => api.post('/cart/clear').then((r) => r.data);
