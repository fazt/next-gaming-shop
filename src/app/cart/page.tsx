'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    setError('');
    
    if (!email && !user) {
      setError('Please enter your email address');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user ? 1 : null, // You could track actual user ID
          customerEmail: email || user?.username || 'guest@example.com',
          items: cart.map(item => ({
            productId: item.product.id,
            quantity: item.quantity,
            price: item.product.price,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create order');
      }

      // Redirect to Cryptomus payment page
      window.location.href = data.payment.url;
    } catch (err: any) {
      setError(err.message || 'Failed to process checkout');
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{ marginTop: '2rem' }}>
        <div className="card">
          <h2>Your Shopping Cart</h2>
          <p>Your cart is empty. Start shopping to add items!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <div className="page-header">
        <h1>Shopping Cart</h1>
      </div>

      <div className="card">
        {cart.map((item) => (
          <div key={item.product.id} className="cart-item">
            <img src={item.product.imageUrl} alt={item.product.name} />
            <div className="cart-item-info">
              <h3>{item.product.name}</h3>
              <p>{item.product.description}</p>
              <p className="product-price">${item.product.price.toFixed(2)}</p>
            </div>
            <div className="cart-item-actions">
              <button
                className="btn btn-secondary"
                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                -
              </button>
              <input
                type="number"
                className="quantity-input"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                min="1"
              />
              <button
                className="btn btn-secondary"
                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              >
                +
              </button>
              <button
                className="btn btn-danger"
                onClick={() => removeFromCart(item.product.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div style={{ marginTop: '2rem', padding: '1rem', borderTop: '2px solid #eee' }}>
          <h2>Total: ${total.toFixed(2)}</h2>
          
          {error && (
            <div style={{ 
              color: '#d32f2f', 
              padding: '0.75rem', 
              backgroundColor: '#ffebee',
              borderRadius: '4px',
              marginTop: '1rem'
            }}>
              {error}
            </div>
          )}

          <div style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', maxWidth: '400px' }}
                required
              />
              <small style={{ color: '#666', display: 'block', marginTop: '0.5rem' }}>
                We'll send your order confirmation and payment details to this email
              </small>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button 
              className="btn btn-success" 
              onClick={handleCheckout}
              disabled={loading}
              style={{ minWidth: '200px' }}
            >
              {loading ? 'Processing...' : '💰 Pay with Crypto'}
            </button>
            <button className="btn btn-danger" onClick={clearCart} disabled={loading}>
              Clear Cart
            </button>
          </div>

          <div style={{ 
            marginTop: '1.5rem', 
            padding: '1rem', 
            backgroundColor: '#f5f5f5', 
            borderRadius: '4px' 
          }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>💎 Accepted Cryptocurrencies:</h4>
            <p style={{ margin: 0, color: '#666' }}>
              Bitcoin (BTC), Ethereum (ETH), USDT, Litecoin (LTC), and more
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
