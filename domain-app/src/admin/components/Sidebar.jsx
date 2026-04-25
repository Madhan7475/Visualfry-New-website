import { useState } from 'react';

const NAV = [
  { id: 'dashboard', icon: '📊', label: 'Dashboard', section: 'OVERVIEW' },
  { id: 'home-preview', icon: '🏠', label: 'Home Preview', section: 'MANAGE' },
  { id: 'works',     icon: '🖼️', label: 'Our Works',  section: null },
  { id: 'quotes',    icon: '💬', label: 'Quotes',     section: null, badge: 'quotes' },
  { id: 'contacts',  icon: '📩', label: 'Contacts',   section: null, badge: 'contacts' },
  { id: 'projects',  icon: '📁', label: 'Projects',   section: null },
  { id: 'invoices',  icon: '🧾', label: 'Invoices',   section: 'BILLING' },
];

export default function Sidebar({ page, onNav, quotes, contacts, onLogout }) {
  const newQuotes = quotes.filter(q => q.status === 'New').length;
  const unreadContacts = contacts.filter(c => c.status === 'Unread').length;

  const getBadge = (id) => {
    if (id === 'quotes') return newQuotes;
    if (id === 'contacts') return unreadContacts;
    return 0;
  };

  return (
    <aside style={{
      width: 240, minHeight: '100vh', background: 'var(--bg2)',
      borderRight: '1px solid var(--border)', display: 'flex',
      flexDirection: 'column', position: 'fixed', top: 0, left: 0, zIndex: 50,
    }}>
      {/* Logo */}
      <div style={{ padding: '22px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg,#7b2d8b,#9b5de5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, flexShrink: 0,
          }}>✦</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--accent)', letterSpacing: '0.02em' }}>VISUALFRY</div>
            <div style={{ fontSize: 9, color: 'var(--text3)', letterSpacing: '0.15em', marginTop: 1 }}>STUDIO ADMIN</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 0' }}>
        {NAV.map((item, i) => {
          const badge = getBadge(item.id);
          const isActive = page === item.id;
          return (
            <div key={item.id}>
              {item.section && (
                <div style={{ padding: '14px 20px 6px', fontSize: 10, color: 'var(--text3)', letterSpacing: '0.15em', fontWeight: 600 }}>
                  {item.section}
                </div>
              )}
              <div onClick={() => onNav(item.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 14px', borderRadius: 12, margin: '2px 8px',
                  cursor: 'pointer', fontSize: 13, fontWeight: isActive ? 600 : 500,
                  color: isActive ? 'var(--accent)' : 'var(--text2)',
                  background: isActive ? 'rgba(155,93,229,0.15)' : 'transparent',
                  position: 'relative', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(155,93,229,0.07)'; e.currentTarget.style.color = 'var(--text)'; } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text2)'; } }}>
                {isActive && (
                  <div style={{ position: 'absolute', left: 0, top: '20%', height: '60%', width: 3, background: 'var(--accent)', borderRadius: '0 3px 3px 0' }} />
                )}
                <span style={{ fontSize: 16, width: 20, textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
                <span style={{ flex: 1 }}>{item.label}</span>
                {badge > 0 && (
                  <span style={{ background: 'var(--accent2)', color: '#fff', fontSize: 10, padding: '1px 7px', borderRadius: 20, fontWeight: 700, flexShrink: 0 }}>
                    {badge}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Footer / User */}
      <div style={{ padding: '16px 16px 20px', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg,#7b2d8b,#9b5de5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontSize: 13,
          }}>MK</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Madhan Kumar</div>
            <div style={{ fontSize: 11, color: 'var(--text3)' }}>Administrator</div>
          </div>
        </div>
        <button onClick={onLogout} style={{
          width: '100%', background: 'rgba(255,92,138,0.08)',
          border: '1px solid rgba(255,92,138,0.2)', color: 'var(--red)',
          borderRadius: 10, padding: '8px', fontFamily: 'var(--font)',
          fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,92,138,0.15)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,92,138,0.08)'}>
          ← Sign Out
        </button>
      </div>
    </aside>
  );
}
