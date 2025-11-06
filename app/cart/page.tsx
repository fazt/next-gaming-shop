'use client';

import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();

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
          <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
            <button className="btn btn-success">Proceed to Checkout</button>
            <button className="btn btn-danger" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
