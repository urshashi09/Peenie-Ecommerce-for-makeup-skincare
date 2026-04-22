// src/services/api.js
import axios from 'axios';

// Change this to your backend URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// API Service
export const api = {
    // User endpoints
    getUserData: async (uid) => {
        const response = await apiClient.get(`/users/${uid}`);
        return response.data;
    },
    
    syncUserWithBackend: async (userData) => {
        const response = await apiClient.post('/users/sync', userData);
        return response.data;
    },
    
    updateWallet: async (uid, amount) => {
        const response = await apiClient.put(`/users/${uid}/wallet`, { amount });
        return response.data;
    },
    
    // Product endpoints
    getProducts: async (filters = {}) => {
        const response = await apiClient.get('/products', { params: filters });
        return response.data;
    },
    
    getProductById: async (id) => {
        const response = await apiClient.get(`/products/${id}`);
        return response.data;
    },
    
    getProductsByCategory: async (category) => {
        const response = await apiClient.get(`/products/category/${category}`);
        return response.data;
    },
    
    getProductsByBrand: async (brand) => {
        const response = await apiClient.get(`/products/brand/${brand}`);
        return response.data;
    },
    
    // Category endpoints
    getCategories: async () => {
        const response = await apiClient.get('/categories');
        return response.data;
    },
    
    getBrands: async () => {
        const response = await apiClient.get('/brands');
        return response.data;
    },
    
    // Cart endpoints
    getCart: async (uid) => {
        const response = await apiClient.get(`/cart/${uid}`);
        return response.data;
    },
    
    addToCart: async (uid, productId, quantity = 1) => {
        const response = await apiClient.post('/cart/add', { uid, productId, quantity });
        return response.data;
    },
    
    updateCartItem: async (uid, productId, quantity) => {
        const response = await apiClient.put('/cart/update', { uid, productId, quantity });
        return response.data;
    },
    
    removeFromCart: async (uid, productId) => {
        const response = await apiClient.delete(`/cart/${uid}/${productId}`);
        return response.data;
    },
    
    // Order endpoints
    createOrder: async (orderData) => {
        const response = await apiClient.post('/orders', orderData);
        return response.data;
    },
    
    getOrders: async (uid) => {
        const response = await apiClient.get(`/orders/${uid}`);
        return response.data;
    },
    
    // Routine endpoints
    getRoutine: async (uid) => {
        const response = await apiClient.get(`/routine/${uid}`);
        return response.data;
    },
    
    updateRoutine: async (uid, routineData) => {
        const response = await apiClient.put(`/routine/${uid}`, routineData);
        return response.data;
    },
    
    completeStep: async (uid, stepId, stepName) => {
        const response = await apiClient.post(`/routine/${uid}/complete`, { stepId, stepName });
        return response.data;
    },
    
    // Photo milestones
    uploadPhoto: async (uid, milestoneDay, imageFile) => {
        const formData = new FormData();
        formData.append('image', imageFile);
        formData.append('uid', uid);
        formData.append('milestoneDay', milestoneDay);
        
        const response = await apiClient.post('/photos/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },
    
    getPhotos: async (uid) => {
        const response = await apiClient.get(`/photos/${uid}`);
        return response.data;
    }
};

// Sync user with backend helper
export const syncUserWithBackend = async (userData) => {
    return api.syncUserWithBackend(userData);
};

export default api;