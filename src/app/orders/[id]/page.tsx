'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface Order {
  id: number;
  status: string;
  total: number;
  customerEmail: string;
  createdAt: string;
  orderItems: Array<{
    id: number;
    quantity: number;
    price: number;
    product: {
      id: number;
      name: string;
      imageUrl: string;
    };
  }>;
  payment: {
    id: number;
    status: string;
    amount: number;
    currency: string;
    cryptoCurrency: string | null;
    cryptoAmount: string | null;
    paymentUrl: string | null;
    paidAt: string | null;
    expiresAt: string | null;
  } | null;
}

export default function OrderPage() {
  const params = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrder();
    // Poll for order updates every 10 seconds
    const interval = setInterval(fetchOrder, 10000);
    return () => clearInterval(interval);
  }, [params.id]);

  const fetchOrder = async () => {
    try {
      const response = await fetch(`/api/orders/${params.id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch order');
      }

      setOrder(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ marginTop: '2rem' }}>
        <div className="card">
          <p>Loading order...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container" style={{ marginTop: '2rem' }}>
        <div className="card">
          <h2>Order Not Found</h2>
          <p>{error || 'The order you are looking for does not exist.'}</p>
          <Link href="/" className="btn btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PAID':
        return '#4caf50';
      case 'PENDING':
      case 'PROCESSING':
        return '#ff9800';
      case 'CANCELLED':
      case 'FAILED':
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
        <h1>Order #{order.id}</h1>
      </div>

      <div className="card">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h2 style={{ margin: 0 }}>
              {getStatusIcon(order.status)} Status: 
              <span style={{ color: getStatusColor(order.status), marginLeft: '0.5rem' }}>
                {order.status}
              </span>
            </h2>
            <p style={{ color: '#666', margin: '0.5rem 0 0 0' }}>
              Order placed: {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h3 style={{ margin: 0 }}>Total: ${order.total.toFixed(2)}</h3>
            <p style={{ color: '#666', margin: '0.5rem 0 0 0' }}>
              Email: {order.customerEmail}
            </p>
          </div>
        </div>

        {order.payment && (
          <div style={{ 
            padding: '1.5rem', 
            backgroundColor: '#f5f5f5', 
            borderRadius: '8px',
            marginBottom: '2rem'
          }}>
            <h3 style={{ marginTop: 0 }}>💳 Payment Information</h3>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              <p style={{ margin: 0 }}>
                <strong>Payment Status:</strong>{' '}
                <span style={{ color: getStatusColor(order.payment.status) }}>
                  {order.payment.status}
                </span>
              </p>
              <p style={{ margin: 0 }}>
                <strong>Amount:</strong> ${order.payment.amount.toFixed(2)} {order.payment.currency}
              </p>
              {order.payment.cryptoCurrency && (
                <p style={{ margin: 0 }}>
                  <strong>Paid with:</strong> {order.payment.cryptoAmount} {order.payment.cryptoCurrency}
                </p>
              )}
              {order.payment.paidAt && (
                <p style={{ margin: 0 }}>
                  <strong>Paid at:</strong> {new Date(order.payment.paidAt).toLocaleString()}
                </p>
              )}
              {order.payment.paymentUrl && order.payment.status === 'PENDING' && (
                <div style={{ marginTop: '1rem' }}>
                  <a 
                    href={order.payment.paymentUrl} 
                    className="btn btn-success"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Complete Payment 💰
                  </a>
                  {order.payment.expiresAt && (
                    <p style={{ color: '#ff9800', margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>
                      ⏰ Payment expires: {new Date(order.payment.expiresAt).toLocaleString()}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        <h3>Order Items</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {order.orderItems.map((item) => (
            <div key={item.id} style={{ 
              display: 'flex', 
              gap: '1rem', 
              padding: '1rem',
              border: '1px solid #eee',
              borderRadius: '8px',
              alignItems: 'center'
            }}>
              <img 
                src={item.product.imageUrl} 
                alt={item.product.name}
                style={{ 
                  width: '80px', 
                  height: '80px', 
                  objectFit: 'cover',
                  borderRadius: '4px'
                }}
              />
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 0.5rem 0' }}>{item.product.name}</h4>
                <p style={{ margin: 0, color: '#666' }}>
                  Quantity: {item.quantity} × ${item.price.toFixed(2)}
                </p>
              </div>
              <div style={{ textAlign: 'right', fontWeight: 'bold' }}>
                ${(item.quantity * item.price).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div style={{ 
          marginTop: '2rem', 
          paddingTop: '1rem', 
          borderTop: '2px solid #eee',
          display: 'flex',
          gap: '1rem'
        }}>
          <Link href="/" className="btn btn-primary">
            Continue Shopping
          </Link>
          <Link href="/orders" className="btn btn-secondary">
            View All Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

