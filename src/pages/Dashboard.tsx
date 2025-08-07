import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { StudentDashboard } from '../components/dashboard/StudentDashboard';
import { VendorDashboard } from '../components/dashboard/VendorDashboard';
import { AdminDashboard } from '../components/dashboard/AdminDashboard';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export const Dashboard: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
          <p className="text-gray-600 mb-6">Please sign in to access your dashboard</p>
          <a href="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700">
            Sign In
          </a>
        </div>
      </div>
    );
  }

  const getDashboardComponent = () => {
    if (!user) return null;
    
    switch (user.role) {
      case 'vendor':
        return <VendorDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <StudentDashboard />;
    }
  };

  const getDashboardTitle = () => {
    if (!user) return 'Dashboard';
    
    switch (user.role) {
      case 'vendor':
        return 'Vendor Dashboard';
      case 'admin':
        return 'Admin Dashboard';
      default:
        return 'Student Dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{getDashboardTitle()}</h1>
          <p className="text-gray-600 mt-2">
            {user?.role === 'admin' 
              ? 'Manage the entire Campus Hub platform'
              : user?.role === 'vendor'
                ? 'Manage your business and track performance'
                : 'Track your orders and discover new businesses'
            }
          </p>
        </div>

        {getDashboardComponent()}
      </div>

      <Footer />
    </div>
  );
}; 