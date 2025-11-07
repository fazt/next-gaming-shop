'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

interface Order {
  id: number;
  status: string;
  total: number;
  createdAt: string;
  orderItems: Array<{
    product: {
      name: string;
      imageUrl: string;
    };
  }>;
  payment: {
    status: string;
  } | null;
}

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [searchEmail, setSearchEmail] = useState('');

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async (emailParam?: string) => {
    try {
      const queryEmail = emailParam || searchEmail;
      if (!queryEmail && !user) {
        setError('Please enter your email to view orders');
        return;
      }

      const params = new URLSearchParams();
      if (user) {
        params.append('userId', '1'); // You could use actual user ID
      } else if (queryEmail) {
        params.append('email', queryEmail);
      }

      const response = await fetch(`/api/orders?${params}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch orders');
      }

      setOrders(data);
      setError('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    fetchOrders(email);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PAID':
        return '#4caf50';
      case 'PENDING':
      case 'PROCESSING':
        return '#ff9800';
      case 'CANCELLED':
        return '#f44336';
      default:
        return '#666';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PAID':
        return '✅';
      case 'PENDING':
        return '⏳';
      case 'PROCESSING':
        return '🔄';
      case 'CANCELLED':
        return '❌';
      default:
        return '📦';
    }
  };

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <div className="page-header">
        <h1>My Orders</h1>
      </div>

      {!user && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3>Track Your Order</h3>
          <form onSubmit={handleSearch}>
            <div className="form-group">
              <label htmlFor="searchEmail">Email Address</label>
              <input
                id="searchEmail"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ maxWidth: '400px' }}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Searching...' : 'Find My Orders'}
            </button>
          </form>
        </div>
      )}

      {error && (
        <div className="card" style={{ backgroundColor: '#ffebee', color: '#d32f2f' }}>
          <p>{error}</p>
        </div>
      )}

      {loading && user ? (
        <div className="card">
          <p>Loading orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="card">
          <h2>No Orders Found</h2>
          <p>You haven't placed any orders yet.</p>
          <Link href="/" className="btn btn-primary">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {orders.map((order) => (
            <div key={order.id} className="card" style={{ padding: '1.5rem' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                marginBottom: '1rem',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0' }}>
                    Order #{order.id}
                  </h3>
                  <p style={{ color: '#666', margin: 0, fontSize: '0.9rem' }}>
                    {new Date(order.createdAt).toLocaleDateString()} at{' '}
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ 
                    padding: '0.5rem 1rem',
                    backgroundColor: getStatusColor(order.status) + '20',
                    color: getStatusColor(order.status),
                    borderRadius: '20px',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem'
                  }}>
                    {getStatusIcon(order.status)} {order.status}
                  </div>
                  <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.2rem' }}>
                    ${order.total.toFixed(2)}
                  </p>
                </div>
              </div>

              <div style={{ 
                display: 'flex', 
                gap: '0.5rem', 
                marginBottom: '1rem',
                overflowX: 'auto'
              }}>
                {order.orderItems.slice(0, 4).map((item, index) => (
                  <img
                    key={index}
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    style={{
                      width: '60px',
                      height: '60px',
                      objectFit: 'cover',
                      borderRadius: '4px',
                      border: '1px solid #eee'
                    }}
                  />
                ))}
                {order.orderItems.length > 4 && (
                  <div style={{
                    width: '60px',
                    height: '60px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    color: '#666'
                  }}>
                    +{order.orderItems.length - 4}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link 
                  href={`/orders/${order.id}`} 
                  className="btn btn-primary"
                >
                  View Details
                </Link>
                {order.payment?.status === 'PENDING' && (
                  <Link 
                    href={`/orders/${order.id}`} 
                    className="btn btn-success"
                  >
                    Complete Payment
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

