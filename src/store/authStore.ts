import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  login: (username: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
  setTokens: (accessToken: string, refreshToken: string) => void;
  getAccessToken: () => string | null;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      accessToken: null,
      refreshToken: null,

      login: async (username: string, password: string) => {
        try {
          const response = await fetch('http://localhost:8000/api/users/login/', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
          });

          if (!response.ok) {
            const errorData = await response.json();
            console.error('Login error response:', errorData);
            
            // Handle specific error cases
            if (errorData.errors) {
              const errorMessages = Object.values(errorData.errors).flat();
              throw new Error(errorMessages.join(', '));
            } else if (errorData.message) {
              throw new Error(errorData.message);
            } else {
              throw new Error(`Login failed: ${response.status} ${response.statusText}`);
            }
          }

          const data = await response.json();
          
          // Transform Django user data to frontend format
          const user: User = {
            id: data.user.id.toString(),
            name: `${data.user.first_name} ${data.user.last_name}`.trim() || data.user.username,
            email: data.user.email,
            role: data.user.user_type,
            phone: data.user.phone_number,
          };

          set({ 
            user, 
            isAuthenticated: true,
            accessToken: data.tokens.access,
            refreshToken: data.tokens.refresh
          });

          // Store tokens in localStorage for API service
          localStorage.setItem('accessToken', data.tokens.access);
          localStorage.setItem('refreshToken', data.tokens.refresh);
        } catch (error) {
          console.error('Login error:', error);
          throw error;
        }
      },

      register: async (userData: any) => {
        try {
          const response = await fetch('http://localhost:8000/api/users/register/', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              username: userData.email,
              email: userData.email,
              password: userData.password,
              password_confirm: userData.password,
              user_type: 'student',
              phone_number: userData.phone,
              first_name: userData.name.split(' ')[0] || '',
              last_name: userData.name.split(' ').slice(1).join(' ') || '',
            }),
          });

                  if (!response.ok) {
          const errorData = await response.json();
          console.error('Registration error response:', errorData);
          
          // Handle specific error cases
          if (errorData.errors) {
            const errorMessages = Object.values(errorData.errors).flat();
            throw new Error(errorMessages.join(', '));
          } else if (errorData.message) {
            throw new Error(errorData.message);
          } else {
            throw new Error(`Registration failed: ${response.status} ${response.statusText}`);
          }
        }

          const data = await response.json();
          
          // Transform Django user data to frontend format
          const user: User = {
            id: data.user.id.toString(),
            name: `${data.user.first_name} ${data.user.last_name}`.trim() || data.user.username,
            email: data.user.email,
            role: data.user.user_type,
            phone: data.user.phone_number,
          };

          set({ 
            user, 
            isAuthenticated: true,
            accessToken: data.tokens.access,
            refreshToken: data.tokens.refresh
          });

          // Store tokens in localStorage for API service
          localStorage.setItem('accessToken', data.tokens.access);
          localStorage.setItem('refreshToken', data.tokens.refresh);
        } catch (error) {
          console.error('Registration error:', error);
          throw error;
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, accessToken: null, refreshToken: null });
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      },

      setUser: (user: User | null) => {
        set({ user, isAuthenticated: !!user });
      },

      setTokens: (accessToken: string, refreshToken: string) => {
        set({ accessToken, refreshToken });
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
      },

      getAccessToken: () => {
        return get().accessToken || localStorage.getItem('accessToken');
      },
    }),
    {
      name: 'auth-storage',
    }
  )
); 