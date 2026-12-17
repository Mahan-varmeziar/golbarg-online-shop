import api from './api';

export const getProducts = (params = {}) =>
	api.get('/product', { params }).then((r) => r.data);

export const getProductById = (id) => api.get(`/product/${id}`).then((r) => r.data);

export const getCategories = () => api.get('/category').then((r) => r.data);
