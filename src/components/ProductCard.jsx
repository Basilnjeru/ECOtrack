// src/components/ProductCard.jsx
import React from 'react';
import placeholderImage from '../assets/product-placeholder.svg';

function ProductCard({ product }) {
  const imageUrl = product.image || placeholderImage;
  const iconMap = {
    'fas fa-tooth': '🦷',
    'fas fa-shopping-bag': '🛍️',
    'fas fa-sun': '☀️',
    'fas fa-tint': '💧',
    'fas fa-trash': '🗑️',
    'fas fa-tshirt': '👕',
    'fas fa-utensils': '🍽️',
    'fas fa-book': '📘'
  };
  const iconSymbol = iconMap[product.imageIcon] || '♻️';

  return (
    <div className="product-card">
      <div className="product-card-header">
        <div className="product-icon">
          <span className="product-icon-symbol" aria-hidden="true">{iconSymbol}</span>
        </div>
        <span className="product-price">{product.price}</span>
      </div>
      <div className="product-body">
        <div className="product-category-pill">{product.category}</div>
        <h3>{product.name}</h3>
        <p className="product-desc">{product.description}</p>
      </div>
      <div className="product-card-footer">
        <div className="rating">
          <span className="stars" aria-label={`${product.rating.toFixed(1)} out of 5 stars`}>
            {Array.from({ length: Math.round(product.rating) }).map((_, index) => (
              <span key={index}>★</span>
            ))}
          </span>
          <span>{product.rating.toFixed(1)}</span>
        </div>
        <div className="product-badge">Best Value</div>
      </div>
    </div>
  );
}

export default ProductCard;
