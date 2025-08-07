import React from 'react';
import { DashboardStats } from './DashboardStats';

export const AdminDashboard: React.FC = () => {
  const stats = [
    { name: 'Total Users', value: '1,234', change: '+12%', changeType: 'positive' },
    { name: 'Active Businesses', value: '89', change: '+5', changeType: 'positive' },
    { name: 'Pending Applications', value: '12', change: '-3', changeType: 'negative' },
    { name: 'Total Revenue', value: '$45,678', change: '+8%', changeType: 'positive' }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'application',
      message: 'New vendor application from Campus Coffee Corner',
      time: '2 hours ago',
      status: 'pending'
    },
    {
      id: 2,
      type: 'business',
      message: 'Tech Repair Hub business profile updated',
      time: '4 hours ago',
      status: 'completed'
    },
    {
      id: 3,
      type: 'user',
      message: 'New student registration: john.doe@campus.edu',
      time: '6 hours ago',
      status: 'completed'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Manage the entire Campus Hub platform</p>
      </div>

      <DashboardStats stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition-colors">
              <div className="text-center">
                <div className="text-2xl font-bold">12</div>
                <div className="text-sm">Pending Applications</div>
              </div>
            </button>
            <button className="bg-green-600 text-white p-4 rounded-lg hover:bg-green-700 transition-colors">
              <div className="text-center">
                <div className="text-2xl font-bold">89</div>
                <div className="text-sm">Active Businesses</div>
              </div>
            </button>
            <button className="bg-yellow-600 text-white p-4 rounded-lg hover:bg-yellow-700 transition-colors">
              <div className="text-center">
                <div className="text-2xl font-bold">5</div>
                <div className="text-sm">New Complaints</div>
              </div>
            </button>
            <button className="bg-purple-600 text-white p-4 rounded-lg hover:bg-purple-700 transition-colors">
              <div className="text-center">
                <div className="text-2xl font-bold">24</div>
                <div className="text-sm">Today's Orders</div>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivities.map(activity => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.status === 'pending' ? 'bg-yellow-400' :
                  activity.status === 'completed' ? 'bg-green-400' :
                  'bg-gray-400'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  activity.status === 'completed' ? 'bg-green-100 text-green-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform Statistics */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Platform Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">1,234</div>
            <div className="text-sm text-gray-600">Total Users</div>
            <div className="text-xs text-green-600">+12% from last month</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">89</div>
            <div className="text-sm text-gray-600">Active Businesses</div>
            <div className="text-xs text-green-600">+5 from last month</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">$45,678</div>
            <div className="text-sm text-gray-600">Total Revenue</div>
            <div className="text-xs text-green-600">+8% from last month</div>
          </div>
        </div>
      </div>
    </div>
  );
}; 