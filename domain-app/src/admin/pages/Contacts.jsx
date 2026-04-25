import { useState } from 'react';
import { Btn, Badge, statusColor, Card, Modal, ModalActions, Table, Td, Tr } from '../components/UI';

export default function Contacts({ contacts, onMarkRead, onDelete, showToast }) {
  const [viewTarget, setViewTarget] = useState(null);

  const handleView = (c) => {
    onMarkRead(c.id);
    setViewTarget({ ...c, status: 'Read' });
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this message?')) return;
    onDelete(id);
    showToast('Message deleted', 'error');
  };

  return (
    <div className="admin-page-container" style={{ animation: 'fadeUp 0.35s ease' }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 24, fontWeight: 800 }}>Contact Messages</div>
        <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 2 }}>
          {contacts.length} messages · {contacts.filter(c => c.status === 'Unread').length} unread
        </div>
      </div>

      <Card style={{ padding: 0 }}>
        <Table headers={['FROM','PHONE','MESSAGE PREVIEW','STATUS','DATE','ACTIONS']}
          empty={contacts.length === 0 ? 'No contact messages yet.' : null}>
          {contacts.map(c => (
            <Tr key={c.id} onClick={() => handleView(c)}>
              <Td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {c.status === 'Unread' && (
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent2)', flexShrink: 0, animation: 'pulseGlow 2s infinite' }} />
                  )}
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text)' }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>{c.email}</div>
                  </div>
                </div>
              </Td>
              <Td>{c.phone}</Td>
              <Td style={{ maxWidth: 280 }}>
                <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {c.message.substring(0, 80)}…
                </div>
              </Td>
              <Td><Badge color={c.status === 'Unread' ? 'yellow' : 'purple'}>{c.status}</Badge></Td>
              <Td>{c.date}</Td>
              <Td>
                <div style={{ display: 'flex', gap: 6 }} onClick={e => e.stopPropagation()}>
                  <Btn variant="ghost" size="sm" onClick={() => handleView(c)}>👁</Btn>
                  <Btn variant="danger" size="sm" onClick={() => handleDelete(c.id)}>🗑️</Btn>
                </div>
              </Td>
            </Tr>
          ))}
        </Table>
      </Card>

      {viewTarget && (
        <Modal open={!!viewTarget} onClose={() => setViewTarget(null)}
          title={viewTarget.name}
          subtitle={viewTarget.date}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 4 }}>EMAIL</div>
              <a href={`mailto:${viewTarget.email}`} style={{ fontSize: 14, color: 'var(--accent)', fontWeight: 500, textDecoration: 'none' }}>{viewTarget.email}</a>
            </div>
            <div>
              <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 4 }}>PHONE</div>
              <div style={{ fontSize: 14, color: 'var(--text)', fontWeight: 500 }}>{viewTarget.phone}</div>
            </div>
          </div>
          <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 8 }}>MESSAGE</div>
          <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.8, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 18px', marginBottom: 4 }}>
            {viewTarget.message}
          </div>
          <ModalActions>
            <Btn variant="ghost" onClick={() => setViewTarget(null)}>Close</Btn>
            <a href={`mailto:${viewTarget.email}`} style={{ textDecoration: 'none' }}>
              <Btn variant="primary">Reply via Email →</Btn>
            </a>
          </ModalActions>
        </Modal>
      )}
    </div>
  );
}
