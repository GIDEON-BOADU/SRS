import { apiService } from './api';
import { Business } from '../types';

export const getBusinesses = async (): Promise<Business[]> => {
  return apiService.getBusinesses();
};

export const createBusiness = async (data: Partial<Business>): Promise<Business> => {
  return apiService.createBusiness(data);
};

export const updateBusiness = async (id: number, data: Partial<Business>): Promise<Business> => {
  return apiService.updateBusiness(id, data);
};

export const deleteBusiness = async (id: number): Promise<void> => {
  return apiService.request<void>(`/businesses/${id}`, {
    method: 'DELETE',
  });
}; 