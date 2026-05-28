import { useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import Drawer from './Drawer.jsx';
import './CartDrawer.css';

export default function CartDrawer() {
  const {
    bag,
    bagCount,
    bagTotal,
    cartOpen,
    setCartOpen,
    removeFromBag,
    updateQty,
  } = useStore();
  const [checkingOut, setCheckingOut] = useState(false);

  const onCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => setCheckingOut(false), 2500);
  };

  return (
    <Drawer
      open={cartOpen}
      onClose={() => setCartOpen(false)}
      title={`Your bag${bagCount ? ` · ${bagCount}` : ''}`}
    >
      {bag.length === 0 ? (
        <div className="cart-empty">
          <div className="empty-mark">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path d="M5 7h14l-1.5 13a2 2 0 0 1-2 1.8h-9a2 2 0 0 1-2-1.8L5 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <h3>Your bag is empty.</h3>
          <p>
            When you add something, it&apos;ll show up here.
          </p>
          <button className="btn btn-primary" onClick={() => setCartOpen(false)}>
            Continue shopping
          </button>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {bag.map((item) => (
              <li className="cart-item" key={`${item.id}-${item.color}`}>
                <div className="cart-thumb">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <div className="cart-meta">
                  <div className="cart-top">
                    <div>
                      <div className="cart-name">{item.name}</div>
                      <div className="cart-color">{item.color}</div>
                    </div>
                    <button
                      className="cart-remove"
                      onClick={() => removeFromBag(item.id, item.color)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </button>
                  </div>
                  <div className="cart-bottom">
                    <div className="cart-qty">
                      <button
                        onClick={() => updateQty(item.id, item.color, item.qty - 1)}
                        disabled={item.qty <= 1}
                        aria-label="Decrease quantity"
                      >−</button>
                      <span>{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.color, item.qty + 1)}
                        aria-label="Increase quantity"
                      >+</button>
                    </div>
                    <div className="cart-price">€{(item.price * item.qty).toLocaleString()}</div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-foot">
            <div className="cart-line">
              <span>Subtotal</span>
              <span>€{bagTotal.toLocaleString()}</span>
            </div>
            <div className="cart-line muted">
              <span>Shipping</span>
              <span>{bagTotal >= 200 ? 'Free' : 'Calculated at checkout'}</span>
            </div>
            <div className="cart-line total">
              <span>Total</span>
              <span>€{bagTotal.toLocaleString()}</span>
            </div>
            <button
              className="btn btn-primary cart-checkout"
              onClick={onCheckout}
              disabled={checkingOut}
            >
              {checkingOut ? 'Redirecting to checkout…' : 'Checkout'}
            </button>
            <button className="cart-link" onClick={() => setCartOpen(false)}>
              Continue shopping
            </button>
          </div>
        </>
      )}
    </Drawer>
  );
}
