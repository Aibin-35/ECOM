import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowRight, Home } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Success: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  // Redirect if no order state exists (e.g. user manually typed /success)
  useEffect(() => {
    if (!order) {
      navigate('/');
      return;
    }

    // Trigger Confetti Celebration!
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1300 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Confetti colours (Primary Cobalt and secondary Orange to match ElectroHub!)
      const colors = ['#1d4ed8', '#ea580c', '#ffffff'];

      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors });
    }, 250);

    return () => clearInterval(interval);
  }, [order, navigate]);

  if (!order) return null;

  return (
    <div style={{
      paddingTop: 'calc(var(--navbar-height) + 40px)',
      paddingBottom: '80px',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-secondary)',
    }}>
      <div className="container" style={{ maxWidth: '650px' }}>
        <div className="glass-panel animate-scale-up" style={{
          padding: '36px',
          background: '#ffffff',
          border: '1px solid var(--border-color)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
          textAlign: 'center',
          borderRadius: '8px',
        }}>
          {/* Success Check Icon */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--success-light)',
            border: '1px solid var(--success)',
            padding: '12px',
            borderRadius: '50%',
            marginBottom: '16px',
          }}>
            <CheckCircle size={36} color="var(--success)" />
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.8rem',
            fontWeight: 800,
            color: 'var(--text-primary)',
            marginBottom: '4px',
          }}>
            Order Confirmed!
          </h1>
          <p style={{
            color: 'var(--success)',
            fontWeight: 700,
            fontSize: '0.9rem',
            marginBottom: '28px',
          }}>
            Thank you for shopping at ElectroHub. Your payment has been processed.
          </p>

          {/* Receipt Info Panel */}
          <div className="glass-panel" style={{
            padding: '20px',
            background: 'var(--bg-secondary)',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '28px',
            border: '1px solid var(--border-color-light)',
            borderRadius: '6px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Stripe Charge Reference</span>
              <strong style={{ fontFamily: 'monospace', color: 'var(--text-primary)' }}>{order.transactionId}</strong>
            </div>

            <div style={{ height: '1px', background: 'var(--border-color-light)' }} />

            {/* Recipient Details */}
            <div>
              <h3 style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Delivery Address</h3>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>{order.shipping.name}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                {order.shipping.address}, {order.shipping.city}, {order.shipping.postalCode}, {order.shipping.country}
              </p>
            </div>

            <div style={{ height: '1px', background: 'var(--border-color-light)' }} />

            {/* Items Summary Table */}
            <div>
              <h3 style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>Items Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {order.items.map((item: any, i: number) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {item.name} <strong style={{ color: 'var(--text-muted)' }}>x{item.quantity}</strong>
                    </span>
                    <strong style={{ color: 'var(--text-primary)' }}>${(item.price * item.quantity).toLocaleString()}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ height: '1px', background: 'var(--border-color-light)' }} />

            {/* Total Row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Amount Paid</span>
              <strong style={{ fontSize: '1.2rem', color: 'var(--accent-primary)' }}>${order.total.toLocaleString()}</strong>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <Link
              to="/catalog"
              className="btn btn-primary"
              style={{ padding: '10px 20px', borderRadius: '4px', fontSize: '0.85rem' }}
            >
              <span>Continue Shopping</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/"
              className="btn btn-secondary"
              style={{ padding: '10px 16px', borderRadius: '4px', gap: '6px', fontSize: '0.85rem' }}
            >
              <Home size={14} />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
