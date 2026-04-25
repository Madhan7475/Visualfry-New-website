import { useState } from 'react';

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('admin@visualfry.com');
  const [pass, setPass] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleLogin = async () => {
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 600));

    // In a real app, this would be an API call.
    // For this prototype, we use a simple check but ensure the logic is separated.
    const isValid = email === 'admin@visualfry.com' && pass === 'admin123';

    if (isValid) {
      onLogin();
    } else {
      setError('Incorrect email or password. Please try again.');
    }
    setLoading(false);
  };

  const inputStyle = (field) => ({
    width: '100%', background: 'rgba(255,255,255,0.03)',
    border: `1px solid ${focusedField === field ? 'var(--accent)' : 'rgba(155,93,229,0.25)'}`,
    boxShadow: focusedField === field ? '0 0 0 3px rgba(199,125,255,0.1)' : 'none',
    borderRadius: 12, padding: '13px 16px', color: 'var(--text)',
    fontFamily: 'var(--font)', fontSize: 14, outline: 'none',
    transition: 'border-color 0.25s, box-shadow 0.25s', marginBottom: 18,
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient orbs */}
      <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(123,45,139,0.3),transparent 70%)', filter: 'blur(80px)', top: -100, left: -100, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(93,35,181,0.2),transparent 70%)', filter: 'blur(80px)', bottom: -80, right: -80, pointerEvents: 'none' }} />
      {/* Grid */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.03, backgroundImage: 'linear-gradient(rgba(155,93,229,1) 1px,transparent 1px),linear-gradient(90deg,rgba(155,93,229,1) 1px,transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />

      <div style={{
        background: 'rgba(14,14,26,0.92)', border: '1px solid rgba(155,93,229,0.35)',
        borderRadius: 28, padding: '52px 44px', width: 420, maxWidth: '95vw',
        position: 'relative', zIndex: 2, backdropFilter: 'blur(20px)',
        boxShadow: '0 0 80px rgba(155,93,229,0.15)',
        animation: 'fadeUp 0.4s ease',
      }}>
        {/* Logo mark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,#7b2d8b,#9b5de5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>✦</div>
          <div>
            <div style={{ fontSize: 13, color: 'var(--accent)', letterSpacing: '0.2em', fontWeight: 700 }}>VISUALFRY STUDIO</div>
          </div>
        </div>

        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Admin Panel</h1>
        <p style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 36 }}>Sign in to manage your studio</p>

        {error && (
          <div style={{ background: 'rgba(255,92,138,0.1)', border: '1px solid rgba(255,92,138,0.3)', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: 'var(--red)', marginBottom: 16 }}>
            ⚠ {error}
          </div>
        )}

        <label style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.12em', display: 'block', marginBottom: 8, fontWeight: 600 }}>EMAIL ADDRESS</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)}
          placeholder="admin@visualfry.com" style={inputStyle('email')}
          onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()} />

        <label style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.12em', display: 'block', marginBottom: 8, fontWeight: 600 }}>PASSWORD</label>
        <input type="password" value={pass} onChange={e => setPass(e.target.value)}
          placeholder="••••••••" style={inputStyle('pass')}
          onFocus={() => setFocusedField('pass')} onBlur={() => setFocusedField(null)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()} />

        <button onClick={handleLogin} disabled={loading} style={{
          width: '100%', background: 'linear-gradient(135deg,#7b2d8b,#9b5de5)',
          border: 'none', color: '#fff', padding: '14px',
          borderRadius: 50, fontFamily: 'var(--font)', fontWeight: 700,
          fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'all 0.3s', letterSpacing: '0.04em',
          boxShadow: '0 4px 24px rgba(155,93,229,0.35)',
          opacity: loading ? 0.7 : 1,
        }}
          onMouseEnter={e => { if (!loading) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 40px rgba(155,93,229,0.5)'; } }}
          onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 24px rgba(155,93,229,0.35)'; }}>
          {loading ? '⟳ Signing In...' : 'Sign In →'}
        </button>

        <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text3)', marginTop: 20 }}>
          Demo: admin@visualfry.com / admin123
        </p>
      </div>
    </div>
  );
}
