'use client';

import React, { useEffect, useState } from 'react';
import TableSkeleton from '@/components/TableSkeleton';
import dummyProducts from '@/constant/data';
import { Product } from '@/types/products';

type Filters = {
  category: string;
  status: string;
  priceRange: string;
  search: string;
};
type ProductTableProps = {
  theme: 'light' | 'dark'
}

const ProductTable = ({ theme }: ProductTableProps) => {
  const [filters, setFilters] = useState<Filters>({
    category: '',
    status: '',
    priceRange: '',
    search: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(dummyProducts as Product[]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const results = (dummyProducts as Product[]).filter(product => {
        if (filters.category && product.category !== filters.category) return false;
        if (filters.status && product.status !== filters.status) return false;
        if (filters.priceRange) {
          const [min, max] = filters.priceRange.split('-').map(Number);
          if (product.price < min || product.price > max) return false;
        }
        if (filters.search) {
          const searchTerm = filters.search.toLowerCase();
          return (
            product.name.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm) ||
            product.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
            product.category.toLowerCase().includes(searchTerm)
          );
        }
        return true;
      });

      setFilteredProducts(results);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [filters]);

  const handleFilterChange = (newFilters: Filters) => {
    setIsLoading(true);
    setFilters(newFilters);
  };

  const categories = [...new Set((dummyProducts as Product[]).map(product => product.category))];

  const bgClass = theme === 'light' ? 'bg-white' : 'bg-gray-800';
  const textPrimary = theme === 'light' ? 'text-gray-900' : 'text-gray-200';
  const textSecondary = theme === 'light' ? 'text-gray-500' : 'text-gray-300';
  const borderColor = theme === 'light' ? 'border-gray-200' : 'border-gray-700';
  const headerBg = theme === 'light' ? 'bg-gray-50' : 'bg-gray-900';
  const inputBg = theme === 'light' ? 'bg-white' : 'bg-gray-700';
  const inputText = theme === 'light' ? 'text-gray-900' : 'text-gray-100';
  const inputBorder = theme === 'light' ? 'border-gray-300' : 'border-gray-600';
  const inputFocusRing = theme === 'light' ? 'focus:ring-blue-500' : 'focus:ring-blue-400';
  const hoverBg = theme === 'light' ? 'hover:bg-gray-100' : 'hover:bg-gray-700';

  return (
    <div className={`${bgClass} rounded-lg shadow p-6`}>
      <div className="flex justify-between items-center mb-6 overscroll-x-auto max-sm:flex-col">
        <h2 className={`text-xl font-semibold ${textPrimary}`}>Product Inventory</h2>
        <div className="flex space-x-4 max-sm:space-x-0 max-sm:space-y-2 max-sm:mt-4 max-sm:w-full max-sm:grid max-sm:grid-cols-1">
          <input
            type="text"
            placeholder="Search products..."
            className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${inputFocusRing} ${inputBorder} ${inputBg} ${inputText}`}
            value={filters.search}
            onChange={(e) => handleFilterChange({ ...filters, search: e.target.value })}
          />

          <select
            className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${inputFocusRing} ${inputBorder} ${inputBg} ${inputText}`}
            value={filters.category}
            onChange={(e) => handleFilterChange({ ...filters, category: e.target.value })}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          <select
            className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${inputFocusRing} ${inputBorder} ${inputBg} ${inputText}`}
            value={filters.status}
            onChange={(e) => handleFilterChange({ ...filters, status: e.target.value })}
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <select
            className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${inputFocusRing} ${inputBorder} ${inputBg} ${inputText}`}
            value={filters.priceRange}
            onChange={(e) => handleFilterChange({ ...filters, priceRange: e.target.value })}
          >
            <option value="">All Prices</option>
            <option value="0-50">$0 - $50</option>
            <option value="50-100">$50 - $100</option>
            <option value="100-500">$100 - $500</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton theme={theme} />
      ) : (
        <div className="overflow-x-auto">
          <table className={`min-w-full divide-y ${borderColor}`}>
            <thead className={`${headerBg}`}>
              <tr>
                {['Product', 'Category', 'Brand', 'Price', 'Stock', 'Rating', 'Status'].map(header => (
                  <th
                    key={header}
                    className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${textSecondary}`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={`divide-y ${borderColor}`}>
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className={`${hoverBg} cursor-pointer transition-colors duration-200`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-700">
                        {product.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className={`text-sm font-medium ${textPrimary}`}>{product.name}</div>
                        <div className={`text-sm ${textSecondary}`}>{product.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${textSecondary}`}>
                    {product.category}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${textSecondary}`}>
                    {product.brand}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${textSecondary}`}>
                    ${product.price.toFixed(2)}
                    {product.discount > 0 && (
                      <span className="ml-2 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                        {product.discount}% off
                      </span>
                    )}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${textSecondary}`}>
                    {product.stock}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`text-sm mr-2 ${textSecondary}`}>{product.rating}</div>
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-yellow-500 h-2 rounded-full"
                          style={{ width: `${(product.rating / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${product.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                        }`}
                    >
                      {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filteredProducts.length === 0 && !isLoading && (
        <div className={`text-center py-8 ${textSecondary}`}>
          No products found matching your filters.
        </div>
      )}
    </div>
  );
};


export default ProductTable