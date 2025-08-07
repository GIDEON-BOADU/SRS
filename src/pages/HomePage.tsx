import React, { useState, useEffect } from 'react';
import { Business, Category } from '../types';
import { BusinessGrid } from '../components/business/BusinessGrid';
import { CategoryFilter } from '../components/business/CategoryFilter';
import { SearchBar } from '../components/common/SearchBar';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { HeroSection } from '../components/common/HeroSection';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { useBusinesses } from '../hooks/useBusinesses';
import { useCategories } from '../hooks/useCategories';

export const HomePage: React.FC = () => {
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
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Search Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <SearchBar 
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search for businesses, services, or products..."
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Categories */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Browse by Category</h2>
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
          />
        </div>

        {/* Businesses Grid */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-foreground">
              {selectedCategory 
                ? `${categories.find(c => c.id === selectedCategory)?.name || 'Category'} Businesses`
                : 'All Businesses'
              }
            </h2>
            <p className="text-muted-foreground">{filteredBusinesses.length} businesses found</p>
          </div>

          <BusinessGrid 
            businesses={filteredBusinesses} 
            categories={categories}
            loading={businessesLoading}
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}; 