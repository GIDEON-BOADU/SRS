const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Categories
  async getCategories(): Promise<any[]> {
    return this.request<any[]>('/categories');
  }

  // Businesses
  async getBusinesses(): Promise<any[]> {
    return this.request<any[]>('/businesses');
  }

  async createBusiness(data: any): Promise<any> {
    return this.request<any>('/businesses', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateBusiness(id: number, data: any): Promise<any> {
    return this.request<any>(`/businesses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // User Profile
  async getUserProfile(): Promise<any> {
    return this.request<any>('/profile');
  }

  async updateUserProfile(data: any): Promise<any> {
    return this.request<any>('/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
}

export const apiService = new ApiService(); 