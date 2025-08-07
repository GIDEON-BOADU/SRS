import React, { useState, useEffect } from 'react';
import { Business, Category } from '../../types';
import { BusinessGrid } from '../business/BusinessGrid';
import { CategoryFilter } from '../business/CategoryFilter';
import { SearchBar } from '../common/SearchBar';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { useBusinesses } from '../../hooks/useBusinesses';
import { useCategories } from '../../hooks/useCategories';

export const StudentDashboard: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { businesses, loading: businessesLoading } = useBusinesses();
  const { categories, loading: categoriesLoading } = useCategories();

  const filteredBusinesses = businesses.filter(business => {
    const matchesCategory = !selectedCategory || business.category_id === selectedCategory;
    const matchesSearch = !searchTerm || 
      business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      business.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch && business.is_active;
  });

  if (businessesLoading || categoriesLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
        <p className="text-gray-600">Discover local businesses and services on campus</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search for businesses, services, or products..."
          className="mb-6"
        />

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {selectedCategory 
              ? `${categories.find(c => c.id === selectedCategory)?.name || 'Category'} Businesses`
              : 'All Businesses'
            }
          </h2>
          <p className="text-gray-600">{filteredBusinesses.length} businesses found</p>
        </div>

        <BusinessGrid
          businesses={filteredBusinesses}
          categories={categories}
          loading={businessesLoading}
        />
      </div>
    </div>
  );
}; 