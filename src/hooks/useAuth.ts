import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const { 
    user, 
    isAuthenticated, 
    login, 
    logout, 
    register, 
    getAccessToken,
    setTokens 
  } = useAuthStore();
  
  return {
    user,
    isAuthenticated,
    login,
    logout,
    register,
    getAccessToken,
    setTokens,
  };
}; 