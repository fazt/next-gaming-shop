'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    alert('Product added to cart!');
  };

  if (loading) {
    return (
      <div className="container" style={{ marginTop: '2rem' }}>
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Welcome to Gaming Shop</h1>
        <p>Discover our amazing gaming products</p>
      </div>

      {products.length === 0 ? (
        <div className="card">
          <p>No products available yet. Check back soon!</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="product-image"
              />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-price">${product.price.toFixed(2)}</div>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>
                  Stock: {product.stock} | Category: {product.category}
                </p>
                <button
                  className="btn btn-success"
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                  style={{ width: '100%', marginTop: '0.5rem' }}
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
