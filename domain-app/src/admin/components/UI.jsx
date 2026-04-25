import { useState, useEffect } from 'react';

// ─── BUTTON ──────────────────────────────────────────────────────────
export function Btn({ children, variant = 'primary', size = 'md', onClick, style = {}, type = 'button', disabled }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
    fontFamily: 'var(--font)', fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none', transition: 'all 0.2s', opacity: disabled ? 0.5 : 1,
    borderRadius: size === 'sm' ? 8 : size === 'lg' ? 50 : 10,
    padding: size === 'sm' ? '5px 12px' : size === 'lg' ? '14px 32px' : '9px 18px',
    fontSize: size === 'sm' ? 12 : size === 'lg' ? 15 : 13,
  };
  const variants = {
    primary: { background: 'linear-gradient(135deg,#7b2d8b,#9b5de5)', color: '#fff', boxShadow: '0 2px 12px rgba(155,93,229,0.3)' },
    outline: { background: 'transparent', border: '1px solid rgba(155,93,229,0.35)', color: 'var(--accent)' },
    ghost: { background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', color: 'var(--text2)' },
    danger: { background: 'rgba(255,92,138,0.1)', border: '1px solid rgba(255,92,138,0.3)', color: 'var(--red)' },
    success: { background: 'rgba(76,255,179,0.1)', border: '1px solid rgba(76,255,179,0.25)', color: 'var(--green)' },
  };
  return (
    <button type={type} disabled={disabled} onClick={onClick}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={e => { if (!disabled && variant === 'primary') { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(155,93,229,0.45)'; } }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = variants[variant].boxShadow || ''; }}>
      {children}
    </button>
  );
}

// ─── BADGE ───────────────────────────────────────────────────────────
export function Badge({ children, color = 'purple' }) {
  const colors = {
    green:  { bg: 'rgba(76,255,179,0.1)',  text: 'var(--green)',  border: 'rgba(76,255,179,0.2)' },
    yellow: { bg: 'rgba(255,215,0,0.1)',   text: 'var(--yellow)', border: 'rgba(255,215,0,0.2)' },
    red:    { bg: 'rgba(255,92,138,0.1)',  text: 'var(--red)',    border: 'rgba(255,92,138,0.2)' },
    purple: { bg: 'rgba(155,93,229,0.12)', text: 'var(--accent)', border: 'rgba(155,93,229,0.25)' },
    orange: { bg: 'rgba(255,159,67,0.1)',  text: 'var(--orange)', border: 'rgba(255,159,67,0.2)' },
  };
  const c = colors[color] || colors.purple;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
      {children}
    </span>
  );
}

export function statusColor(s) {
  if (['New','Unread','Active'].includes(s)) return 'yellow';
  if (['In Progress','In Review','Review'].includes(s)) return 'orange';
  if (['Won','Completed','Paid'].includes(s)) return 'green';
  if (['Lost','Rejected'].includes(s)) return 'red';
  if (['Planning','Draft','Read','Quoted'].includes(s)) return 'purple';
  return 'purple';
}

// ─── CARD ────────────────────────────────────────────────────────────
export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 20, padding: 24, ...style
    }}>
      {children}
    </div>
  );
}

// ─── INPUT ───────────────────────────────────────────────────────────
export function Input({ label, type = 'text', value, onChange, placeholder, required, style = {}, rows }) {
  const [focused, setFocused] = useState(false);
  const inputStyle = {
    width: '100%', background: 'rgba(255,255,255,0.03)',
    border: `1px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
    boxShadow: focused ? '0 0 0 3px rgba(199,125,255,0.08)' : 'none',
    borderRadius: 10, padding: '11px 14px', color: 'var(--text)',
    fontFamily: 'var(--font)', fontSize: 13, outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s', ...style
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && <label style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.1em', fontWeight: 600 }}>{label}{required && ' *'}</label>}
      {rows
        ? <textarea value={value} onChange={onChange} placeholder={placeholder} rows={rows}
            style={{ ...inputStyle, resize: 'vertical' }}
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
        : <input type={type} value={value} onChange={onChange} placeholder={placeholder}
            style={inputStyle}
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      }
    </div>
  );
}

// ─── SELECT ──────────────────────────────────────────────────────────
export function Select({ label, value, onChange, options, style = {} }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && <label style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.1em', fontWeight: 600 }}>{label}</label>}
      <select value={value} onChange={onChange}
        style={{
          width: '100%', background: 'rgba(255,255,255,0.03)',
          border: `1px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
          borderRadius: 10, padding: '11px 14px', color: 'var(--text)',
          fontFamily: 'var(--font)', fontSize: 13, outline: 'none', cursor: 'pointer',
          transition: 'border-color 0.2s', appearance: 'none', ...style
        }}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
        {options.map(o => <option key={o} value={o} style={{ background: 'var(--bg2)' }}>{o}</option>)}
      </select>
    </div>
  );
}

// ─── MODAL ───────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, subtitle, children, width = 580 }) {
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 200,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backdropFilter: 'blur(4px)', animation: 'fadeIn 0.2s ease',
      }}>
      <div style={{
        background: 'var(--bg2)', border: '1px solid var(--border2)',
        borderRadius: 24, padding: 36, width, maxWidth: '95vw', maxHeight: '90vh',
        overflowY: 'auto', position: 'relative',
        boxShadow: '0 0 80px rgba(155,93,229,0.2)',
        animation: 'fadeUp 0.25s ease',
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: 18, right: 18,
          background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',
          borderRadius: 8, width: 32, height: 32, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', fontSize: 16, color: 'var(--text2)',
          transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,92,138,0.1)'; e.currentTarget.style.color = 'var(--red)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text2)'; }}>
          ✕
        </button>
        {title && <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{title}</div>}
        {subtitle && <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 28 }}>{subtitle}</div>}
        {children}
      </div>
    </div>
  );
}

export function ModalActions({ children }) {
  return (
    <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 28, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
      {children}
    </div>
  );
}

// ─── TOAST ───────────────────────────────────────────────────────────
export function Toast({ message, type, visible }) {
  if (!visible) return null;
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  return (
    <div style={{
      position: 'fixed', bottom: 28, right: 28,
      background: 'var(--bg3)', border: '1px solid var(--border2)',
      borderRadius: 14, padding: '14px 20px', fontSize: 13, color: 'var(--text)',
      zIndex: 9999, display: 'flex', alignItems: 'center', gap: 10,
      minWidth: 260, boxShadow: '0 8px 40px rgba(0,0,0,0.4)',
      animation: 'toastIn 0.3s ease',
    }}>
      {icons[type] || icons.success} {message}
    </div>
  );
}

// ─── PROGRESS BAR ────────────────────────────────────────────────────
export function ProgressBar({ value }) {
  const color = value === 100 ? 'var(--green)' : value > 60 ? 'var(--purple)' : 'var(--orange)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ height: 6, background: 'rgba(155,93,229,0.15)', borderRadius: 3, overflow: 'hidden', width: 80 }}>
        <div style={{ height: '100%', borderRadius: 3, background: color, width: `${value}%`, transition: 'width 0.4s' }} />
      </div>
      <span style={{ fontSize: 12, color: 'var(--text3)' }}>{value}%</span>
    </div>
  );
}

// ─── TABLE ───────────────────────────────────────────────────────────
export function Table({ headers, children, empty }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {headers.map(h => (
              <th key={h} style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.1em', fontWeight: 600, padding: '10px 14px', borderBottom: '1px solid var(--border)', textAlign: 'left', whiteSpace: 'nowrap' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
      {empty && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text3)' }}>
          <div style={{ fontSize: 40, marginBottom: 10, opacity: 0.4 }}>📭</div>
          <div style={{ fontSize: 14 }}>{empty || 'No records found. Click "Add" to create one.'}</div>
        </div>
      )}
    </div>
  );
}

export function Td({ children, style = {} }) {
  return <td style={{ fontSize: 13, padding: '13px 14px', borderBottom: '1px solid rgba(155,93,229,0.07)', color: 'var(--text2)', verticalAlign: 'middle', ...style }}>{children}</td>;
}

export function Tr({ children, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <tr onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default', background: hovered ? 'rgba(155,93,229,0.04)' : 'transparent', transition: 'background 0.15s' }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {children}
    </tr>
  );
}

// ─── FORM GRID ───────────────────────────────────────────────────────
export function FormGrid({ children, cols = 2 }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 16 }}>
      {children}
    </div>
  );
}

export function FullCol({ children }) {
  return <div style={{ gridColumn: '1 / -1' }}>{children}</div>;
}

// ─── SECTION LABEL ───────────────────────────────────────────────────
export function SectionLabel({ children }) {
  return <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.15em', fontWeight: 600, marginBottom: 8, marginTop: 8 }}>{children}</div>;
}

// ─── SEARCH INPUT ────────────────────────────────────────────────────
export function SearchInput({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div style={{ position: 'relative' }}>
      <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 14, color: 'var(--text3)', pointerEvents: 'none' }}>🔍</span>
      <input value={value} onChange={onChange} placeholder={placeholder}
        style={{
          background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
          borderRadius: 12, padding: '9px 14px 9px 36px', color: 'var(--text)',
          fontFamily: 'var(--font)', fontSize: 13, outline: 'none', width: 220,
          transition: 'border-color 0.2s',
        }} />
    </div>
  );
}

// ─── CHIP ────────────────────────────────────────────────────────────
export function Chip({ label, selected, onClick }) {
  return (
    <button type="button" onClick={onClick} style={{
      padding: '5px 14px', borderRadius: 20, cursor: 'pointer',
      fontFamily: 'var(--font)', fontWeight: selected ? 600 : 400, fontSize: 12,
      border: `1px solid ${selected ? 'var(--accent)' : 'var(--border)'}`,
      background: selected ? 'rgba(199,125,255,0.12)' : 'rgba(255,255,255,0.02)',
      color: selected ? 'var(--accent)' : 'var(--text3)',
      transition: 'all 0.2s',
    }}>
      {label}
    </button>
  );
}

// ─── UPLOAD ZONE ─────────────────────────────────────────────────────
export function UploadZone({ onFile, preview }) {
  const [dragging, setDragging] = useState(false);
  const handleFile = f => { if (f && f.type.startsWith('image/')) { const r = new FileReader(); r.onload = e => onFile(e.target.result); r.readAsDataURL(f); } };
  return (
    <label style={{
      display: 'block', border: `2px dashed ${dragging ? 'var(--accent)' : 'var(--border)'}`,
      borderRadius: 14, padding: 28, textAlign: 'center', cursor: 'pointer',
      background: dragging ? 'rgba(155,93,229,0.06)' : 'transparent',
      transition: 'all 0.2s',
    }}
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}>
      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />
      {preview
        ? <img src={preview} alt="preview" style={{ maxWidth: '100%', maxHeight: 120, borderRadius: 8 }} />
        : <>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🖼️</div>
            <div style={{ fontSize: 13, color: 'var(--text3)' }}>Click or drag to upload image</div>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>PNG, JPG, GIF up to 10MB</div>
          </>
      }
    </label>
  );
}

// ─── STAT CARD ───────────────────────────────────────────────────────
export function StatCard({ label, value, change, changeColor, icon, barColor }) {
  return (
    <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 18, padding: '22px 20px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, borderRadius: '0 0 18px 18px', background: barColor }} />
      <div style={{ position: 'absolute', right: 18, top: 18, fontSize: 24, opacity: 0.25 }}>{icon}</div>
      <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 10 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1 }}>{value}</div>
      {change && <div style={{ fontSize: 12, color: changeColor || 'var(--green)', marginTop: 8, fontWeight: 600 }}>{change}</div>}
    </div>
  );
}

// ─── fmt ─────────────────────────────────────────────────────────────
export function fmtCurrency(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}
