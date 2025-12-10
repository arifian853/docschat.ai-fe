import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Only auto-logout for 401 on protected routes, not auth routes
        if (error.response?.status === 401) {
            const isAuthRoute = error.config?.url?.includes('/auth/login') ||
                error.config?.url?.includes('/auth/register');

            // Don't redirect if we're on login/register - let the component handle the error
            if (!isAuthRoute) {
                const token = localStorage.getItem('token');
                // Only redirect if user was previously authenticated
                if (token) {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                }
            }
        }
        return Promise.reject(error);
    }
);

export default api;
