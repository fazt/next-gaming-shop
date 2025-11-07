'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PRODUCTS_PER_PAGE = 12;

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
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
    toast.success('Product added to cart!', {
      description: `${product.name} has been added to your cart.`,
    });
  };

  // Pagination logic
  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;
  const currentProducts = products.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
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
        {products.length > 0 && (
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
            Showing {startIndex + 1} - {Math.min(endIndex, products.length)} of {products.length} products
          </p>
        )}
      </div>

      {products.length === 0 ? (
        <div className="card">
          <p>No products available yet. Check back soon!</p>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {currentProducts.map((product) => (
            <div key={product.id} className="product-card">
              <a href={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="product-image"
                  style={{ cursor: 'pointer' }}
                />
              </a>
              <div className="product-info">
                <a href={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <h3 style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#007bff'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'inherit'}>
                    {product.name}
                  </h3>
                </a>
                <p>{product.description}</p>
                <div className="product-price">${product.price.toFixed(2)}</div>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>
                  Stock: {product.stock} | Category: {product.category}
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <button
                    className="btn btn-success"
                    onClick={() => handleAddToCart(product)}
                    disabled={product.stock === 0}
                    style={{ flex: 1 }}
                  >
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                  <a href={`/products/${product.id}`} style={{ flex: 1 }}>
                    <button
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                    >
                      View Details
                    </button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            gap: '1rem',
            marginTop: '3rem',
            marginBottom: '2rem'
          }}>
            <Button
              variant="outline"
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  style={{
                    padding: '0.5rem 1rem',
                    border: '1px solid #ddd',
                    borderRadius: '0.375rem',
                    background: currentPage === page ? '#007bff' : 'white',
                    color: currentPage === page ? 'white' : '#333',
                    cursor: 'pointer',
                    fontWeight: currentPage === page ? '600' : '400',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage !== page) {
                      e.currentTarget.style.background = '#f5f5f5';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== page) {
                      e.currentTarget.style.background = 'white';
                    }
                  }}
                >
                  {page}
                </button>
              ))}
            </div>

            <Button
              variant="outline"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        )}
      </>
      )}
    </div>
  );
}
