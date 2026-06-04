// src/pages/SustainableProducts.jsx
import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import { sustainableProducts } from '../data/mockData';

/**
 * Sustainable Products Page
 * Displays eco-friendly products with search and category filtering
 */
function SustainableProducts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Extract unique categories from product data
  const categories = ['all', ...new Set(sustainableProducts.map(p => p.category))];

  // Filter products based on search term and category
  const filteredProducts = sustainableProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalProducts = sustainableProducts.length;
  const averageRating = (
    sustainableProducts.reduce((acc, item) => acc + item.rating, 0) / totalProducts
  ).toFixed(1);

  return (
    <div>
      <div className="products-hero">
        <div className="products-hero-copy">
          <h2>Eco-Friendly Products Made Easy</h2>
          <p>
            Discover sustainable alternatives across everyday categories. Search, filter, and compare
            responsibly sourced items that help you reduce waste, support green manufacturing, and
            shop smarter.
          </p>
          <div className="hero-stats">
            <div>
              <strong>{totalProducts}</strong>
              <span>Products</span>
            </div>
            <div>
              <strong>{categories.length - 1}</strong>
              <span>Categories</span>
            </div>
            <div>
              <strong>{averageRating}</strong>
              <span>Avg. Rating</span>
            </div>
          </div>
        </div>
        <div className="products-hero-visual">
          <div className="product-hero-card">
            <div className="product-hero-icon" aria-hidden="true">
              🌿
            </div>
            <div>
              <p>Top category</p>
              <h3>Kitchen & Home</h3>
            </div>
          </div>
          <div className="product-hero-card product-hero-card-alt">
            <div className="product-hero-icon" aria-hidden="true">
              🛡️
            </div>
            <div>
              <p>Eco-friendly score</p>
              <h3>92%</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="products-header">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          category={selectedCategory}
          setCategory={setSelectedCategory}
          categories={categories}
        />
      </div>

      <div className="category-chips">
        {categories.map(cat => (
          <button
            key={cat}
            className={`chip ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat === 'all' ? 'All Products' : cat}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <span aria-hidden="true" className="empty-state-icon">🔍</span>
          <h3>No products found</h3>
          <p>Try a different search term or clear the category filter.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SustainableProducts;
