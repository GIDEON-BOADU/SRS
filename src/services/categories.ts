import { apiService } from './api';
import { Category } from '../types';

export const getCategories = async (): Promise<Category[]> => {
  return apiService.getCategories();
};

export const createCategory = async (data: Partial<Category>): Promise<Category> => {
  return apiService.request<Category>('/categories', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const updateCategory = async (id: number, data: Partial<Category>): Promise<Category> => {
  return apiService.request<Category>(`/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const deleteCategory = async (id: number): Promise<void> => {
  return apiService.request<void>(`/categories/${id}`, {
    method: 'DELETE',
  });
}; 