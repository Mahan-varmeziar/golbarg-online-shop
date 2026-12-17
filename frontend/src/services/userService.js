import api from './api';

export const getProfile = () => api.get('/user/profile').then((r) => r.data);

export const updateProfile = (payload) => api.put('/user/profile', payload).then((r) => r.data);
