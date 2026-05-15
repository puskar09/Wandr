import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const client = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('wandr-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let isRedirecting = false;

client.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || '';
    if (url.includes('/auth/login') || url.includes('/auth/register')) {
      return Promise.reject(error);
    }
    if (error.response?.status === 401 && !isRedirecting) {
      isRedirecting = true;
      localStorage.removeItem('wandr-token');
      if (window.location.hash !== '#/auth') {
        window.location.hash = '#/auth';
      }
      setTimeout(() => { isRedirecting = false; }, 2000);
    }
    return Promise.reject(error);
  }
);

export const login = (email, password) =>
  client.post('/auth/login', { email, password }).then(r => r.data);

export const register = (email, name, password) =>
  client.post('/auth/register', { email, name, password }).then(r => r.data);

export const getMe = () =>
  client.get('/auth/me').then(r => r.data);

export const updateMe = (data) =>
  client.patch('/auth/me', data).then(r => r.data);

export const getDestinations = (status) =>
  client.get('/destinations', { params: status && status !== 'all' ? { status } : {} })
    .then(r => (Array.isArray(r.data) ? r.data : []))
    .catch(() => []);

export const createDestination = (data) =>
  client.post('/destinations', data).then(r => r.data);

export const updateDestination = (id, data) =>
  client.patch(`/destinations/${id}`, data).then(r => r.data);

export const deleteDestination = (id) =>
  client.delete(`/destinations/${id}`).then(r => r.data);

export const getJournals = (destinationId) =>
  client.get(`/destinations/${destinationId}/journals`)
    .then(r => (Array.isArray(r.data) ? r.data : []))
    .catch(() => []);

export const createJournal = (destinationId, data) =>
  client.post(`/destinations/${destinationId}/journals`, data).then(r => r.data);

export const getJournal = (id) =>
  client.get(`/journals/${id}`).then(r => r.data);

export const updateJournal = (id, data) =>
  client.patch(`/journals/${id}`, data).then(r => r.data);

export const deleteJournal = (id) =>
  client.delete(`/journals/${id}`).then(r => r.data);

export const getStats = () =>
  client.get('/stats').then(r => r.data);

export default client;