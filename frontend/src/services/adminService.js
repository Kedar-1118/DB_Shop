import api from './api';

export const adminLogin = (pin) => api.post('/admin/login', { pin });
export const verifyToken = () => api.get('/admin/verify');
