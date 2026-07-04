import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { VirtualCreditCard } from '../components/VirtualCreditCard';

export const Checkout: React.FC = () => {
  const { items, cartSubtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0) {
      navigate('/catalog');
    }
  }, [items, navigate]);

  // Shipping Form States
  const [shippingName, setShippingName] = useState(user?.name || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');

  // Payment Form States
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState(user?.name || '');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [focusedField, setFocusedField] = useState('');

  // UI States
  const [step, setStep] = useState<1 | 2>(1); // 1 = Shipping, 2 = Payment
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingName || !address || !city || !postalCode) {
      setValidationError('Please complete all shipping address fields.');
      return;
    }
    setValidationError('');
    setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !cardName || !expiry || !cvv) {
      setValidationError('Please fill in all credit card details.');
      return;
    }
    
    // Simple validation lengths
    const cleanCard = cardNumber.replace(/\s/g, '');
    if (cleanCard.length < 16) {
      setValidationError('Invalid card number. Must be 16 digits.');
      return;
    }
    if (expiry.length < 5 || !expiry.includes('/')) {
      setValidationError('Invalid expiry date. Use MM/YY format.');
      return;
    }
    if (cvv.length < 3) {
      setValidationError('Invalid CVV. Must be 3 digits.');
      return;
    }

    setValidationError('');
    setLoading(true);

    // Simulate Stripe payment processing latency
    setTimeout(() => {
      setLoading(false);
      
      const orderSummary = {
        items: items.map(item => ({
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity
        })),
        total: cartSubtotal,
        shipping: {
          name: shippingName,
          address,
          city,
          postalCode,
          country
        },
        transactionId: `ch_${Math.random().toString(36).substring(2, 12)}`
      };

      // Clear Cart state before navigating
      clearCart();

      // Navigate to success page carrying the order summary state
      navigate('/success', { state: { order: orderSummary } });
    }, 2800);
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9\s]/g, '');
    const clean = val.replace(/\s/g, '');
    let formatted = '';
    for (let i = 0; i < clean.length; i++) {
      if (i > 0 && i % 4 === 0) {
        formatted += ' ';
      }
      formatted += clean[i];
    }
    setCardNumber(formatted.substring(0, 19));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/[^0-9/]/g, '');
    if (val.length === 2 && !val.includes('/') && expiry.length === 1) {
      val += '/';
    }
    setExpiry(val.substring(0, 5));
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setCvv(val.substring(0, 3));
  };

  // Calculations
  const originalSubtotal = items.reduce((sum, item) => sum + item.product.originalPrice * item.quantity, 0);
  const totalSavings = items.reduce((sum, item) => sum + item.product.discount * item.quantity, 0);

  return (
    <div style={{ paddingTop: 'calc(var(--navbar-height) + 40px)', paddingBottom: '80px', minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        {/* Back navigation */}
        <button
          onClick={() => {
            if (step === 2 && !loading) {
              setStep(1);
            } else if (!loading) {
              navigate('/catalog');
            }
          }}
          disabled={loading}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--text-secondary)',
            marginBottom: '24px',
            fontSize: '0.85rem',
            fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
          className="nav-link-hover"
        >
          <ArrowLeft size={14} />
          <span>{step === 2 ? 'Back to Shipping details' : 'Back to Catalog'}</span>
        </button>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '32px',
          alignItems: 'flex-start',
        }} className="checkout-layout">
          
          {/* LEFT: Shipping Form / Payment Form */}
          <main>
            {validationError && (
              <div style={{
                background: 'var(--danger-light)',
                border: '1px solid var(--danger)',
                borderRadius: '4px',
                padding: '10px 12px',
                color: 'var(--danger)',
                fontSize: '0.85rem',
                fontWeight: 600,
                marginBottom: '20px',
              }}>
                {validationError}
              </div>
            )}

            {step === 1 ? (
              /* STEP 1: SHIPPING INFORMATION */
              <div className="glass-panel" style={{ padding: '24px', background: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', borderBottom: '1px solid var(--border-color-light)', paddingBottom: '10px' }}>
                  <Truck size={18} color="var(--accent-primary)" />
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700 }}>Shipping Information</h2>
                </div>

                <form onSubmit={handleNextStep} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Harlan Ellison"
                      className="form-input"
                      value={shippingName}
                      onChange={(e) => setShippingName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Street Address</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 1042 Neon Boulevard, Suite 42"
                      className="form-input"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="grid-cols-2">
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Neo-Detroit"
                        className="form-input"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Postal Code</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 48201"
                        className="form-input"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Country</label>
                    <select
                      className="form-input"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      style={{ cursor: 'pointer', outline: 'none' }}
                    >
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Japan">Japan</option>
                      <option value="Germany">Germany</option>
                      <option value="Singapore">Singapore</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '12px', borderRadius: '4px', marginTop: '8px' }}
                  >
                    Continue to Payment
                  </button>
                </form>
              </div>
            ) : (
              /* STEP 2: PAYMENT METHOD (Simulated Stripe Elements) */
              <div className="glass-panel" style={{ padding: '24px', background: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', borderBottom: '1px solid var(--border-color-light)', paddingBottom: '10px' }}>
                  <CreditCard size={18} color="var(--accent-primary)" />
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700 }}>Secure Payment Details</h2>
                </div>

                {/* Virtual Credit Card */}
                <VirtualCreditCard
                  cardNumber={cardNumber}
                  cardName={cardName}
                  expiry={expiry}
                  cvv={cvv}
                  focusedField={focusedField}
                />

                {loading ? (
                  <div style={{
                    padding: '30px 0',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    color: 'var(--text-secondary)',
                  }}>
                    <Loader2 size={32} color="var(--accent-primary)" className="spin" style={{
                      animation: 'spin 1.5s linear infinite',
                    }} />
                    <strong style={{ color: 'var(--accent-primary)', fontSize: '0.95rem' }}>Processing Stripe Charge...</strong>
                    <p style={{ fontSize: '0.8rem', textAlign: 'center', maxWidth: '300px', color: 'var(--text-muted)' }}>
                      Authorizing sandbox transactions via ElectroHub secure gateway modules.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handlePaymentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label">Name on Card</label>
                      <input
                        type="text"
                        required
                        className="form-input"
                        placeholder="e.g. HARLAN ELLISON"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField('')}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Card Number</label>
                      <input
                        type="text"
                        required
                        className="form-input"
                        placeholder="4242 4242 4242 4242"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        onFocus={() => setFocusedField('number')}
                        onBlur={() => setFocusedField('')}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="grid-cols-2">
                      <div className="form-group">
                        <label className="form-label">Expiry Date</label>
                        <input
                          type="text"
                          required
                          className="form-input"
                          placeholder="MM/YY"
                          value={expiry}
                          onChange={handleExpiryChange}
                          onFocus={() => setFocusedField('expiry')}
                          onBlur={() => setFocusedField('')}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">CVV Code</label>
                        <input
                          type="password"
                          required
                          className="form-input"
                          placeholder="CVV"
                          value={cvv}
                          onChange={handleCvvChange}
                          onFocus={() => setFocusedField('cvv')}
                          onBlur={() => setFocusedField('')}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ width: '100%', padding: '12px', borderRadius: '4px', marginTop: '8px', background: 'var(--accent-secondary)', borderColor: 'var(--accent-secondary)' }}
                    >
                      Place Order &bull; ${cartSubtotal.toLocaleString()}
                    </button>
                  </form>
                )}
              </div>
            )}
          </main>

          {/* RIGHT: ORDER SUMMARY */}
          <aside className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', background: '#fff' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, borderBottom: '1px solid var(--border-color-light)', paddingBottom: '8px' }}>
              Order Review
            </h3>

            {/* Items list summary */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '240px', overflowY: 'auto' }}>
              {items.map((item) => (
                <div key={item.product.id} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    style={{ width: '40px', height: '40px', objectFit: 'contain', borderRadius: '4px', background: 'var(--bg-secondary)', padding: '2px' }}
                  />
                  <div style={{ flexGrow: 1, minWidth: 0 }}>
                    <h4 style={{ fontSize: '0.8rem', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.product.name}
                    </h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Qty: {item.quantity}</span>
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>${(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Invoice summaries */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--border-color-light)', paddingTop: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span>Subtotal</span>
                <span>${originalSubtotal.toLocaleString()}</span>
              </div>
              
              {totalSavings > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--success)' }}>
                  <span>Instant Savings</span>
                  <span>-${totalSavings.toLocaleString()}</span>
                </div>
              )}
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span>Shipping</span>
                <span style={{ color: 'var(--success)', fontWeight: 600 }}>FREE</span>
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1rem',
                fontWeight: 800,
                borderTop: '1px solid var(--border-color-light)',
                paddingTop: '8px',
                marginTop: '4px',
                color: 'var(--text-primary)',
              }}>
                <span>Grand Total</span>
                <span>${cartSubtotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Handshake security details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', borderTop: '1px solid var(--border-color-light)', paddingTop: '12px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={12} color="var(--success)" />
                <span>SSL Secured Sandbox Server</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CreditCard size={12} color="var(--success)" />
                <span>Simulated Stripe Integrations</span>
              </div>
            </div>
          </aside>

        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .checkout-layout {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </div>
  );
};
