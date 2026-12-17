import api from './api';

export const sendOtp = (mobile) => api.post('/auth/send-otp', { mobile }).then((r) => r.data);

export const checkOtp = (mobile, code) =>
	api.post('/auth/check-otp', { mobile, code }).then((r) => r.data);
