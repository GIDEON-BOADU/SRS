import { apiService } from './api';

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export const authService = {
  async login(data: LoginData): Promise<any> {
    return apiService.request<any>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async register(data: RegisterData): Promise<any> {
    return apiService.request<any>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async logout(): Promise<void> {
    return apiService.request<void>('/auth/logout', {
      method: 'POST',
    });
  },

  async getCurrentUser(): Promise<any> {
    return apiService.request<any>('/auth/me');
  },
}; 