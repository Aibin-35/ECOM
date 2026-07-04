import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { items, cartSubtotal, updateQuantity, removeFromCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleCheckout = () => {
    onClose();
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/auth?redirect=checkout');
    }
  };

  // Calculations for savings
  const originalSubtotal = items.reduce((sum, item) => sum + item.product.originalPrice * item.quantity, 0);
  const totalSavings = items.reduce((sum, item) => sum + item.product.discount * item.quantity, 0);

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(15, 23, 42, 0.4)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          zIndex: 1100,
          animation: 'fade-in 0.2s ease-out',
        }}
      />

      {/* Drawer Container */}
      <div
        className="glass-panel"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          height: '100vh',
          width: '100%',
          maxWidth: '440px',
          borderRadius: 0,
          borderTop: 'none',
          borderRight: 'none',
          borderBottom: 'none',
          zIndex: 1200,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-4px 0 24px rgba(15, 23, 42, 0.15)',
          animation: 'slide-in-right 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          background: '#fff',
        }}
      >
        {/* Drawer Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-color-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} color="var(--accent-primary)" />
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.25rem',
              fontWeight: 700,
            }}>Shopping Cart ({items.length})</h2>
          </div>
          <button
            onClick={onClose}
            style={{
              padding: '6px',
              borderRadius: '50%',
              background: 'var(--bg-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              transition: 'all var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--text-primary)';
              e.currentTarget.style.background = 'var(--border-color-light)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.background = 'var(--bg-secondary)';
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Drawer Body (Items List) */}
        <div style={{
          flexGrow: 1,
          overflowY: 'auto',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          background: 'var(--bg-secondary)',
        }}>
          {items.length === 0 ? (
            <div style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              gap: '16px',
              textAlign: 'center',
            }}>
              <ShoppingBag size={48} strokeWidth={1} style={{ color: 'var(--text-muted)' }} />
              <p style={{ fontWeight: 700 }}>Your cart is empty</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Explore our deal items to find discount laptops.</p>
              <button
                onClick={() => { onClose(); navigate('/catalog'); }}
                className="btn btn-primary"
                style={{ marginTop: '8px', padding: '10px 20px', fontSize: '0.85rem' }}
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                style={{
                  display: 'flex',
                  gap: '16px',
                  background: '#fff',
                  border: '1px solid var(--border-color-light)',
                  borderRadius: '8px',
                  padding: '12px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
                }}
              >
                {/* Product Thumbnail */}
                <div style={{
                  width: '70px',
                  height: '70px',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '4px',
                  flexShrink: 0,
                }}>
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    style={{ width: '85%', height: '85%', objectFit: 'contain' }}
                  />
                </div>

                {/* Details Container */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  flexGrow: 1,
                  minWidth: 0,
                }}>
                  <div>
                    <h4 style={{
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      marginBottom: '4px',
                      color: 'var(--text-primary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}>
                      {item.product.name}
                    </h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                        ${item.product.price}
                      </span>
                      {item.product.discount > 0 && (
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                          ${item.product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quantity and Actions */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: '8px',
                  }}>
                    {/* Quantity Controls */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color-light)',
                      borderRadius: '16px',
                      padding: '2px',
                    }}>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <Minus size={10} />
                      </button>
                      <span style={{
                        width: '24px',
                        textAlign: 'center',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                      }}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <Plus size={10} />
                      </button>
                    </div>

                    {/* Trash Button */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        padding: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'color var(--transition-fast)',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div style={{
            padding: '20px 24px',
            borderTop: '1px solid var(--border-color-light)',
            background: '#fff',
          }}>
            {/* Calculation rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span>Subtotal ({items.reduce((acc, i) => acc + i.quantity, 0)} items)</span>
                <span>${originalSubtotal.toLocaleString()}</span>
              </div>
              
              {totalSavings > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--success)' }}>
                  <span>Instant Savings</span>
                  <span>-${totalSavings.toLocaleString()}</span>
                </div>
              )}
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span>Shipping</span>
                <span style={{ color: 'var(--success)', fontWeight: 600 }}>FREE</span>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.15rem',
                fontWeight: 800,
                borderTop: '1px solid var(--border-color-light)',
                paddingTop: '12px',
                marginTop: '4px',
                color: 'var(--text-primary)',
              }}>
                <span>Total</span>
                <span>${cartSubtotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Savings Callout */}
            {totalSavings > 0 && (
              <div style={{
                background: 'var(--success-light)',
                color: 'var(--success)',
                fontSize: '0.8rem',
                padding: '8px 12px',
                borderRadius: '4px',
                fontWeight: 600,
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                <ShieldCheck size={14} />
                <span>You are saving ${totalSavings.toLocaleString()} on this order!</span>
              </div>
            )}

            {/* Checkout Action Button */}
            <button
              onClick={handleCheckout}
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px', borderRadius: '4px' }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};
