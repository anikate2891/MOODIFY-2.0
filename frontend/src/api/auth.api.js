import axios from 'axios';

export const api = axios.create({
    baseURL: 'http://localhost:3000/api',
    withCredentials: true, // Include cookies for authentication
});

export const loginUser = (data) => api.post('/auth/login', data)

export const registerUser = (data) => api.post('/auth/register', data)

export const getMe = () => api.get('/auth/me')


export const logoutUser = () => api.post('/auth/logout')

export const refreshToken = () => api.post('/auth/refresh')