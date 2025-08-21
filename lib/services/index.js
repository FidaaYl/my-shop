/**
 * API Service - Main API client with interceptors
 */

import { API_BASE_URL } from '../lib/utils/constants';
import { tokenStorage } from '../lib/utils/tokenStorage';

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = tokenStorage.getAccessToken();
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers
      },
      ...options
    };

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      
      if (response.status === 401) {
        // Token expired, try to refresh
        await this.refreshToken();
        // Retry original request
        const newToken = tokenStorage.getAccessToken();
        config.headers.Authorization = `Bearer ${newToken}`;
        const retryResponse = await fetch(url, config);
        return this.handleResponse(retryResponse);
      }
      
      return this.handleResponse(response);
    } catch (error) {
      throw new Error(`Network error: ${error.message}`);
    }
  }

  async handleResponse(response) {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }
    
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return response.json();
    }
    
    return response.text();
  }

  async refreshToken() {
    const refreshToken = tokenStorage.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token');
    }

    const response = await fetch(`${this.baseURL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken })
    });

    if (!response.ok) {
      tokenStorage.clearTokens();
      window.location.href = '/login';
      throw new Error('Token refresh failed');
    }

    const { accessToken, refreshToken: newRefreshToken } = await response.json();
    tokenStorage.setTokens(accessToken, newRefreshToken);
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, { method: 'GET', ...options });
  }

  post(endpoint, data = null, options = {}) {
    return this.request(endpoint, { 
      method: 'POST', 
      body: data, 
      ...options 
    });
  }

  put(endpoint, data = null, options = {}) {
    return this.request(endpoint, { 
      method: 'PUT', 
      body: data, 
      ...options 
    });
  }

  patch(endpoint, data = null, options = {}) {
    return this.request(endpoint, { 
      method: 'PATCH', 
      body: data, 
      ...options 
    });
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, { method: 'DELETE', ...options });
  }
}

export const apiClient = new ApiClient();