import React, { useState } from 'react';
import { Business, Product, Order } from '../../types';
import { DashboardStats } from './DashboardStats';

export const VendorDashboard: React.FC = () => {
  const [business] = useState<Business>({
    id: 1,
    name: 'Campus Coffee Corner',
    description: 'Premium coffee and snacks for students',
    category_id: 1,
    owner_id: 1,
    phone: '+1234567890',
    email: 'coffee@campus.edu',
    address: '123 University Ave, Campus Building A',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  });

  const [products] = useState<Product[]>([
    {
      id: 1,
      business_id: 1,
      name: 'Espresso',
      description: 'Single shot of espresso',
      price: 2.50,
      is_available: true,
      stock_quantity: 100,
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z'
    },
    {
      id: 2,
      business_id: 1,
      name: 'Cappuccino',
      description: 'Espresso with steamed milk and foam',
      price: 3.50,
      is_available: true,
      stock_quantity: 50,
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z'
    }
  ]);

  const [recentOrders] = useState<Order[]>([
    {
      id: 1,
      customer_id: 1,
      business_id: 1,
      total_amount: 6.00,
      status: 'pending',
      payment_status: 'paid',
      created_at: '2024-01-15T10:30:00Z',
      updated_at: '2024-01-15T10:30:00Z'
    }
  ]);

  const stats = [
    { name: 'Total Orders', value: '24', change: '+12%', changeType: 'positive' },
    { name: 'Revenue', value: '$1,234', change: '+8%', changeType: 'positive' },
    { name: 'Products', value: products.length.toString(), change: '+2', changeType: 'positive' },
    { name: 'Rating', value: '4.5', change: '+0.2', changeType: 'positive' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Vendor Dashboard</h1>
        <p className="text-gray-600">Manage your business and track performance</p>
      </div>

      <DashboardStats stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Business Information */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Business Information</h2>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-500">Business Name</label>
              <p className="text-gray-900">{business.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Description</label>
              <p className="text-gray-900">{business.description}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Contact</label>
              <p className="text-gray-900">{business.phone}</p>
              <p className="text-gray-900">{business.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Address</label>
              <p className="text-gray-900">{business.address}</p>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders.map(order => (
              <div key={order.id} className="border border-gray-200 rounded-lg p-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-900">Order #{order.id}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">${order.total_amount}</p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      order.status === 'completed' ? 'bg-green-100 text-green-800' :
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Products</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
            Add Product
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map(product => (
            <div key={product.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium text-gray-900">{product.name}</h3>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  product.is_available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {product.is_available ? 'Available' : 'Out of Stock'}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-900">${product.price}</span>
                <span className="text-sm text-gray-500">Stock: {product.stock_quantity}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}; 