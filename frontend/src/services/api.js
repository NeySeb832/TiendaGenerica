// src/services/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Agrega el token a cada petición
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// SIN redirección automática — solo muestra el error
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Error API:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

export default API;