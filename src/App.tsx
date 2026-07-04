import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { AuthPage } from './pages/AuthPage';
import { Checkout } from './pages/Checkout';
import { Success } from './pages/Success';

import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function MainAppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      background: 'var(--bg-primary)',
      color: 'var(--text-primary)',
      position: 'relative',
    }}>
      {/* Sticky Top Navigation */}
      <Navbar onOpenCart={() => setIsCartOpen(true)} />

      {/* Slide-out Shopping Cart */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Main Pages Content */}
      <div style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />
        </Routes>
      </div>

      {/* Futuristic Glassmorphic Footer */}
      <footer className="glass-panel" style={{
        marginTop: 'auto',
        borderRadius: 0,
        borderBottom: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        padding: '48px 0 24px 0',
        background: 'rgba(6, 8, 20, 0.8)',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
            gap: '40px',
            marginBottom: '40px',
          }} className="grid-cols-4">
            
            {/* Column 1: Brand Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.3rem',
                letterSpacing: '2px',
                background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                AETHER
              </span>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Developing ambient spatial hardware pipelines, bio-haptic feedback loops, and sovereign mental interface layers. Built for sandbox testing.
              </p>
            </div>

            {/* Column 2: Pipelines */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Pipelines</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
                <li><a href="/catalog" style={{ color: 'var(--text-secondary)' }} className="nav-link-hover">Spatial Series</a></li>
                <li><a href="/catalog" style={{ color: 'var(--text-secondary)' }} className="nav-link-hover">Neural Wearables</a></li>
                <li><a href="/catalog" style={{ color: 'var(--text-secondary)' }} className="nav-link-hover">Ambient Audio</a></li>
              </ul>
            </div>

            {/* Column 3: Resources */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Resources</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
                <li><span style={{ color: 'var(--text-secondary)' }}>Firmware Patches</span></li>
                <li><span style={{ color: 'var(--text-secondary)' }}>Developer SDK</span></li>
                <li><span style={{ color: 'var(--text-secondary)' }}>Handshake API</span></li>
              </ul>
            </div>

            {/* Column 4: Encryption Status */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Telemetry Security</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                Fully encrypted sandbox state. SSL verified links, zero-trust token storage in LocalStorage.
              </p>
            </div>

          </div>

          <div style={{
            borderTop: '1px solid var(--glass-border)',
            paddingTop: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
          }}>
            <span>&copy; {new Date().getFullYear()} ElectroHub. All rights reserved.</span>
            <div style={{ display: 'flex', gap: '16px' }}>
              <span>Sandbox Terms</span>
              <span>Encryption Protocols</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <MainAppContent />
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
