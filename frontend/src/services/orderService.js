import api from './api';

export const createOrder = (payload) => api.post('/order', payload).then((r) => r.data);

export const getMyOrders = () => api.get('/order').then((r) => r.data);

export const getOrderById = (id) => api.get(`/order/${id}`).then((r) => r.data);
