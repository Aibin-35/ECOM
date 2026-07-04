import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, RefreshCw, Award } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/ProductCard';

export const Home: React.FC = () => {
  const { products, toggleCategory, toggleBrand, clearFilters } = useProducts();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Active Timer State for Deals Countdown
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset to random countdown
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Filter 3 deals items (with discount > 0)
  const dealsProducts = products.filter(p => p.discount > 0).slice(0, 3);

  const handleCategoryClick = (category: string) => {
    clearFilters();
    toggleCategory(category);
    navigate('/catalog');
  };

  const handleBrandClick = (brand: string) => {
    clearFilters();
    toggleBrand(brand as any);
    navigate('/catalog');
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() !== '') {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const padZero = (n: number) => (n < 10 ? `0${n}` : n);

  return (
    <div style={{ paddingTop: 'calc(var(--navbar-height) + 30px)', minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      
      {/* HERO BANNER SECTION */}
      <section style={{ padding: '24px 0' }}>
        <div className="container">
          <div className="glass-panel" style={{
            background: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
            color: '#ffffff',
            borderRadius: '12px',
            padding: '60px 48px',
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            alignItems: 'center',
            gap: '40px',
            boxShadow: '0 10px 25px -5px rgba(30, 58, 138, 0.15)',
          }}>
            <div>
              <span style={{
                background: 'var(--accent-secondary)',
                color: '#fff',
                fontSize: '0.8rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                padding: '4px 10px',
                borderRadius: '4px',
                letterSpacing: '1px',
                display: 'inline-block',
                marginBottom: '16px',
              }}>
                Summer Event Special
              </span>
              
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 800,
                lineHeight: '1.15',
                marginBottom: '16px',
              }}>
                Level Up Your Setup.<br />
                Save up to $200 on Select Laptops.
              </h1>
              
              <p style={{
                fontSize: '1.05rem',
                color: 'rgba(255, 255, 255, 0.8)',
                marginBottom: '28px',
                lineHeight: '1.5',
              }}>
                From powerful RTX gaming laptops to ultrathin MacBook Air M3 models. Free express shipping on orders over $499.
              </p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => { clearFilters(); navigate('/catalog'); }}
                  className="btn btn-glow-cyan"
                  style={{ borderRadius: '4px', padding: '12px 24px' }}
                >
                  <span>Shop Laptop Deals</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => handleCategoryClick('Gaming')}
                  className="btn btn-secondary"
                  style={{
                    borderRadius: '4px',
                    padding: '12px 24px',
                    background: 'transparent',
                    color: '#fff',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#fff'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)'}
                >
                  Browse Gaming Series
                </button>
              </div>
            </div>

            {/* Visual element representing a laptop mockup */}
            <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
              <div style={{
                width: '100%',
                maxWidth: '380px',
                aspectRatio: '1.4/1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <img
                  src="/images/macbook-air.jpg"
                  alt="ElectroHub Laptops Hero"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.15))',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RETAIL CONFIDENCE STRIP */}
      <section style={{ padding: '24px 0' }}>
        <div className="container">
          <div className="glass-panel grid-cols-4" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            padding: '24px',
            background: '#fff',
          }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Truck size={28} color="var(--accent-primary)" />
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>Free Express Shipping</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>On all laptop orders over $499</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ShieldCheck size={28} color="var(--accent-primary)" />
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>Secure Transactions</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Stripe-powered checkout encryption</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <RefreshCw size={28} color="var(--accent-primary)" />
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>30-Day Easy Returns</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Hassle-free dynamic refunds</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Award size={28} color="var(--accent-primary)" />
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>OEM Warranties</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>100% genuine factory coverage</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CATEGORY FOCUS */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>Shop Laptops by Type</h2>
          </div>
          
          <div className="grid-cols-4">
            <div
              onClick={() => handleCategoryClick('Gaming')}
              className="glass-panel glass-panel-interactive"
              style={{ padding: '24px', textAlign: 'center', cursor: 'pointer', background: '#fff' }}
            >
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>Gaming Laptops</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>RTX 40-Series powerhouses</p>
            </div>
            
            <div
              onClick={() => handleCategoryClick('Ultrabook')}
              className="glass-panel glass-panel-interactive"
              style={{ padding: '24px', textAlign: 'center', cursor: 'pointer', background: '#fff' }}
            >
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>Thin & Light</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Everyday portability & style</p>
            </div>

            <div
              onClick={() => handleCategoryClick('Business')}
              className="glass-panel glass-panel-interactive"
              style={{ padding: '24px', textAlign: 'center', cursor: 'pointer', background: '#fff' }}
            >
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>Business Series</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ThinkPads & pro devices</p>
            </div>

            <div
              onClick={() => handleCategoryClick('Budget')}
              className="glass-panel glass-panel-interactive"
              style={{ padding: '24px', textAlign: 'center', cursor: 'pointer', background: '#fff' }}
            >
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>Budget Everyday</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Value laptops under $700</p>
            </div>
          </div>
        </div>
      </section>

      {/* TOP DEALS WITH COUNTDOWN TIMER */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          <div className="glass-panel" style={{
            background: '#fff',
            padding: '24px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Hot Deals of the Day
              </h2>
              <div style={{
                background: 'var(--danger-light)',
                color: 'var(--danger)',
                padding: '4px 10px',
                borderRadius: '4px',
                fontWeight: 700,
                fontSize: '0.8rem',
              }}>
                LIMITED OFFER
              </div>
            </div>

            {/* Countdown timer UI */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              <span>Offer Ends In:</span>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <span style={{ background: '#1e293b', color: '#fff', padding: '4px 6px', borderRadius: '4px', fontFamily: 'monospace' }}>
                  {padZero(timeLeft.hours)}
                </span>
                <span>:</span>
                <span style={{ background: '#1e293b', color: '#fff', padding: '4px 6px', borderRadius: '4px', fontFamily: 'monospace' }}>
                  {padZero(timeLeft.minutes)}
                </span>
                <span>:</span>
                <span style={{ background: '#1e293b', color: '#fff', padding: '4px 6px', borderRadius: '4px', fontFamily: 'monospace' }}>
                  {padZero(timeLeft.seconds)}
                </span>
              </div>
            </div>
          </div>

          <div className="grid-cols-3">
            {dealsProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR BRANDS SEGMENT */}
      <section style={{ padding: '40px 0' }}>
        <div className="container">
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>Shop Popular Laptop Brands</h2>
          </div>

          <div className="grid-cols-6" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: '16px',
          }}>
            {['Apple', 'Dell', 'Lenovo', 'HP', 'ASUS', 'Acer'].map((brand) => (
              <div
                key={brand}
                onClick={() => handleBrandClick(brand as any)}
                className="glass-panel glass-panel-interactive"
                style={{
                  padding: '20px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '1rem',
                  background: '#fff',
                }}
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section style={{ padding: '60px 0 80px 0', borderTop: '1px solid var(--border-color-light)' }}>
        <div className="container" style={{ maxWidth: '650px' }}>
          <div className="glass-panel" style={{
            padding: '36px',
            textAlign: 'center',
            background: '#fff',
            boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
          }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>
              Subscribe to ElectroHub Drops
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '24px' }}>
              Receive emails on inventory rests, exclusive coupons, and student discount verification drops.
            </p>

            {subscribed ? (
              <div className="animate-scale-up" style={{
                background: 'var(--success-light)',
                border: '1px solid var(--success)',
                borderRadius: '4px',
                padding: '12px',
                color: 'var(--success)',
                fontWeight: 600,
                fontSize: '0.85rem',
              }}>
                Subscription Confirmed! Welcome to ElectroHub.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <input
                  type="email"
                  required
                  placeholder="Enter email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flexGrow: 1,
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    padding: '12px 16px',
                    fontSize: '0.9rem',
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ borderRadius: '4px', padding: '12px 20px' }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {styleOverrides}
    </div>
  );
};

const styleOverrides = (
  <style>{`
    @media (max-width: 992px) {
      .grid-cols-6 {
        grid-template-columns: repeat(3, 1fr) !important;
      }
    }
    @media (max-width: 576px) {
      .grid-cols-6 {
        grid-template-columns: repeat(2, 1fr) !important;
      }
    }
  `}</style>
);
