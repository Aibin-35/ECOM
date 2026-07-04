import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Search, Laptop, MapPin, Tag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';

interface NavbarProps {
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCart }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();
  const { searchQuery, setSearchQuery, clearFilters, toggleCategory } = useProducts();
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== '/catalog') {
      navigate('/catalog');
    }
  };

  const handleDeptClick = (type: 'all' | 'gaming' | 'ultrabook' | 'business' | 'deals') => {
    clearFilters();
    if (type === 'gaming') {
      toggleCategory('Gaming');
    } else if (type === 'ultrabook') {
      toggleCategory('Ultrabook');
    } else if (type === 'business') {
      toggleCategory('Business');
    } else if (type === 'deals') {
      // Filter for items with a discount
      toggleCategory('Gaming');
      toggleCategory('Ultrabook');
      toggleCategory('Business');
      toggleCategory('Budget');
      // Set some brand filter or let it show discount cards
    }
    navigate('/catalog');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    }}>
      {/* Top Secondary Promos Bar */}
      <div style={{
        background: '#0f172a',
        color: '#f8fafc',
        fontSize: '0.75rem',
        padding: '6px 0',
        fontWeight: 500,
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={12} color="var(--accent-secondary)" /> Deliver to: <strong style={{ color: '#fff' }}>Neo-Detroit, US</strong>
            </span>
            <span>|</span>
            <span>⚡ Summer Sale Event is Live!</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Tag size={12} color="var(--accent-secondary)" /> Use code: <strong style={{ color: 'var(--accent-secondary)' }}>ELECTRO2026</strong> for extra 5% off
            </span>
            <Link to="/catalog" style={{ textDecoration: 'underline' }}>Track Orders</Link>
          </div>
        </div>
      </div>

      {/* Main Brand & Actions Header */}
      <div style={{
        background: 'var(--bg-primary)',
        borderBottom: '1px solid var(--border-color-light)',
        padding: '12px 0',
      }}>
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}>
          {/* logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              background: 'var(--accent-primary)',
              padding: '6px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Laptop size={22} color="#fff" />
            </div>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.5rem',
              letterSpacing: '0.5px',
              color: 'var(--accent-primary)',
            }}>
              ELECTRO<span style={{ color: 'var(--accent-secondary)' }}>HUB</span>
            </span>
          </Link>

          {/* Search bar */}
          <div style={{
            position: 'relative',
            maxWidth: '500px',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
          }}>
            <Search size={18} color="var(--text-secondary)" style={{
              position: 'absolute',
              left: '16px',
              pointerEvents: 'none',
            }} />
            <input
              type="text"
              placeholder="Search laptops (e.g. MacBook, RTX 4080, ASUS...)"
              value={searchQuery}
              onChange={handleSearchChange}
              style={{
                width: '100%',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '24px',
                padding: '10px 16px 10px 48px',
                fontSize: '0.9rem',
                color: 'var(--text-primary)',
                transition: 'all var(--transition-fast)',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--accent-primary)';
                e.target.style.background = '#fff';
                e.target.style.boxShadow = '0 0 0 3px rgba(29, 78, 216, 0.15)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border-color)';
                e.target.style.background = 'var(--bg-secondary)';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Navigation Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {isAuthenticated ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Hello,</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', maxWidth: '100px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {user?.name.split(' ')[0]}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  style={{
                    color: 'var(--text-secondary)',
                    background: 'none',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                    transition: 'color var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                  title="Logout Account"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/auth" style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                color: 'var(--text-primary)',
              }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Sign in / Register</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <User size={14} /> My Account
                </span>
              </Link>
            )}

            {/* Shopping Cart Indicator */}
            <button
              onClick={onOpenCart}
              style={{
                background: 'var(--accent-light)',
                border: '1px solid rgba(29, 78, 216, 0.1)',
                padding: '8px 16px',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--accent-primary)',
                transition: 'all var(--transition-fast)',
                cursor: 'pointer',
                fontWeight: 700,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--accent-primary)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--accent-light)';
                e.currentTarget.style.color = 'var(--accent-primary)';
              }}
            >
              <ShoppingCart size={18} />
              <span style={{ fontSize: '0.9rem' }}>Cart</span>
              {cartCount > 0 && (
                <span style={{
                  background: 'var(--accent-secondary)',
                  color: '#fff',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '10px',
                }}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Tertiary Departments Bar */}
      <div style={{
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color-light)',
        padding: '8px 0',
      }}>
        <div className="container" style={{ display: 'flex', gap: '24px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          <button onClick={() => handleDeptClick('all')} className="nav-link-hover" style={{ fontWeight: 600 }}>All Laptops</button>
          <button onClick={() => handleDeptClick('gaming')} className="nav-link-hover" style={{ fontWeight: 600 }}>Gaming Laptops</button>
          <button onClick={() => handleDeptClick('ultrabook')} className="nav-link-hover" style={{ fontWeight: 600 }}>Thin & Light Ultrabooks</button>
          <button onClick={() => handleDeptClick('business')} className="nav-link-hover" style={{ fontWeight: 600 }}>Business Machines</button>
          <button onClick={() => handleDeptClick('deals')} className="nav-link-hover" style={{ color: 'var(--accent-secondary)', fontWeight: 700 }}>Weekly Deals</button>
        </div>
      </div>
    </header>
  );
};
