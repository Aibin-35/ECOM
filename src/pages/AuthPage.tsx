import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { User, Mail, Lock, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AuthPage: React.FC = () => {
  const { login, signup, loginAsGuest, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || 'catalog';

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // UI states
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already authenticated, redirect away
  useEffect(() => {
    if (isAuthenticated) {
      navigate(`/${redirect}`);
    }
  }, [isAuthenticated, navigate, redirect]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (activeTab === 'register') {
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      
      setLoading(true);
      const success = await signup(name, email, password);
      setLoading(false);

      if (success) {
        navigate(`/${redirect}`);
      } else {
        setError('Email already exists or registration failed.');
      }
    } else {
      setLoading(true);
      const success = await login(email, password);
      setLoading(false);

      if (success) {
        navigate(`/${redirect}`);
      } else {
        setError('Invalid email or password. Use (buyer@electrohub.com / password123) for quick entry.');
      }
    }
  };

  const handleGuestSignIn = () => {
    loginAsGuest();
    navigate(`/${redirect}`);
  };

  return (
    <div style={{
      paddingTop: 'calc(var(--navbar-height) + 50px)',
      paddingBottom: '80px',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-secondary)',
    }}>
      <div className="glass-panel animate-scale-up" style={{
        width: '100%',
        maxWidth: '440px',
        padding: '32px',
        background: '#ffffff',
        border: '1px solid var(--border-color)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
        borderRadius: '8px',
      }}>
        {/* Toggle tabs */}
        <div style={{
          display: 'flex',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color-light)',
          borderRadius: '4px',
          padding: '4px',
          marginBottom: '24px',
        }}>
          <button
            onClick={() => { setActiveTab('login'); setError(''); }}
            style={{
              flex: 1,
              padding: '8px',
              borderRadius: '2px',
              fontWeight: 700,
              fontSize: '0.85rem',
              color: activeTab === 'login' ? '#fff' : 'var(--text-secondary)',
              background: activeTab === 'login' ? 'var(--accent-primary)' : 'transparent',
              transition: 'all var(--transition-fast)',
              cursor: 'pointer',
            }}
          >
            Sign In
          </button>
          <button
            onClick={() => { setActiveTab('register'); setError(''); }}
            style={{
              flex: 1,
              padding: '8px',
              borderRadius: '2px',
              fontWeight: 700,
              fontSize: '0.85rem',
              color: activeTab === 'register' ? '#fff' : 'var(--text-secondary)',
              background: activeTab === 'register' ? 'var(--accent-primary)' : 'transparent',
              transition: 'all var(--transition-fast)',
              cursor: 'pointer',
            }}
          >
            Register
          </button>
        </div>

        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.4rem',
          fontWeight: 800,
          marginBottom: '6px',
          textAlign: 'center',
          color: 'var(--text-primary)',
        }}>
          {activeTab === 'login' ? 'Access Account' : 'Create Account'}
        </h2>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.8rem',
          textAlign: 'center',
          marginBottom: '24px',
        }}>
          {activeTab === 'login'
            ? 'Sign in to access saved shipping billing cards and checkouts.'
            : 'Register a buying signature in the ElectroHub database.'}
        </p>

        {error && (
          <div style={{
            background: 'var(--danger-light)',
            border: '1px solid var(--danger)',
            borderRadius: '4px',
            padding: '10px 12px',
            color: 'var(--danger)',
            fontSize: '0.8rem',
            fontWeight: 600,
            marginBottom: '16px',
          }}>
            {error}
          </div>
        )}

        {/* Auth form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {activeTab === 'register' && (
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Full Name</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <User size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px' }} />
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="e.g. Harlan Ellison"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ paddingLeft: '38px', width: '100%' }}
                />
              </div>
            </div>
          )}

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px' }} />
              <input
                type="email"
                required
                className="form-input"
                placeholder="e.g. buyer@electrohub.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ paddingLeft: '38px', width: '100%' }}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Password</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px' }} />
              <input
                type="password"
                required
                className="form-input"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingLeft: '38px', width: '100%' }}
              />
            </div>
          </div>

          {activeTab === 'register' && (
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Verify Password</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px' }} />
                <input
                  type="password"
                  required
                  className="form-input"
                  placeholder="Verify Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={{ paddingLeft: '38px', width: '100%' }}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px', marginTop: '6px', borderRadius: '4px', gap: '8px' }}
          >
            {loading ? (
              <span>Syncing Credentials...</span>
            ) : activeTab === 'login' ? (
              <>
                <LogIn size={16} />
                <span>Sign In</span>
              </>
            ) : (
              <>
                <UserPlus size={16} />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        {/* Separator */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          margin: '20px 0',
          color: 'var(--text-muted)',
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}>
          <div style={{ flexGrow: 1, height: '1px', background: 'var(--border-color-light)' }} />
          <span>Or</span>
          <div style={{ flexGrow: 1, height: '1px', background: 'var(--border-color-light)' }} />
        </div>

        {/* Guest access */}
        <button
          onClick={handleGuestSignIn}
          className="btn btn-secondary"
          style={{ width: '100%', padding: '10px', borderRadius: '4px' }}
        >
          Quick Sign In as Guest
        </button>

        {/* Hint credentials */}
        {activeTab === 'login' && (
          <p style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            textAlign: 'center',
            marginTop: '20px',
            lineHeight: '1.4',
            background: 'var(--bg-secondary)',
            padding: '10px',
            borderRadius: '4px',
            border: '1px solid var(--border-color-light)',
          }}>
            Mock login email: <strong style={{ color: 'var(--text-primary)' }}>buyer@electrohub.com</strong> <br />
            Mock passkey: <strong style={{ color: 'var(--text-primary)' }}>password123</strong>
          </p>
        )}
      </div>
    </div>
  );
};
