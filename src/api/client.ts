import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '@/src/utils/constants';

const fallbackBaseUrl = 'http://localhost:8080';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? fallbackBaseUrl,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync(STORAGE_KEYS.token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error?.response?.status === 401) {
      await SecureStore.deleteItemAsync(STORAGE_KEYS.token);
      await SecureStore.deleteItemAsync(STORAGE_KEYS.user);
    }
    return Promise.reject(error);
  }
);
