/* eslint-disable no-console */

import axios from 'axios';
import { AppError } from '../errors/AppError';
import { STORAGE_KEYS } from '../constants/storageKeys';
import type {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';

// API Configuration
const API_BASE_URL =
  import.meta.env.VITE_API_KEY ?? 'http://localhost:3000/api';

const API_TIMEOUT = 30000; // 30 seconds

export interface ApiError {
  message: string;
  status: number;
  code?: string;
  errors?: unknown;
}

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);

    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }

    config.headers.set('X-Request-ID', generateRequestId());

    if (import.meta.env.DEV) {
      console.log('API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        data: config.data,
        headers: config.headers,
      });
    }

    return config;
  },
  (error: AxiosError) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  },
);

// Response interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<any>) => {
    const { response, request } = error;

    if (response) {
      const { status, data } = response;

      if (status === 401) {
        handleUnauthorized();
      }

      return Promise.reject(
        new AppError({
          message: data?.message || 'Server error occurred',
          status,
          code: data?.code,
          fieldErrors: data?.errors,
        }),
      );
    }

    if (request) {
      return Promise.reject(
        new AppError({
          message: 'Network error - no response received',
          status: 0,
          code: 'NETWORK_ERROR',
        }),
      );
    }

    return Promise.reject(
      new AppError({
        message: 'Request setup failed',
        status: 0,
        code: 'REQUEST_SETUP_ERROR',
      }),
    );
  },
);

// Helper functions
function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function handleUnauthorized(): void {
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);

  // Redirect to login page
  if (typeof window !== 'undefined') {
    window.location.href = '/auth/login';
  }
}

// Export the axios instance for advanced usage
export { apiClient };

// Export types
export type { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError };
