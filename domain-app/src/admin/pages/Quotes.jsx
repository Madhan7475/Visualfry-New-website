import { useState } from 'react';
import { Btn, Badge, statusColor, Card, Modal, ModalActions, Table, Td, Tr, Chip, SearchInput } from '../components/UI';
import { QUOTE_STATUSES } from '../data/seed';

export default function Quotes({ quotes, onStatusChange, onCreateInvoice, showToast }) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [viewTarget, setViewTarget] = useState(null);

  const filtered = quotes.filter(q => {
    const matchSearch = q.name.toLowerCase().includes(search.toLowerCase()) ||
      q.company.toLowerCase().includes(search.toLowerCase()) ||
      q.service.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || q.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleStatus = (id, status) => {
    onStatusChange(id, status);
    setViewTarget(prev => prev?.id === id ? { ...prev, status } : prev);
    showToast(`Status updated to ${status}`);
  };

  return (
    <div className="admin-page-container" style={{ animation: 'fadeUp 0.35s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>Quote Requests</div>
          <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 2 }}>
            {quotes.length} total · {quotes.filter(q => q.status === 'New').length} new
          </div>
        </div>
        <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Search quotes..." />
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {['All', ...QUOTE_STATUSES].map(s => (
          <Chip key={s} label={s} selected={filterStatus === s} onClick={() => setFilterStatus(s)} />
        ))}
      </div>

      <Card style={{ padding: 0 }}>
        <div style={{ padding: '0 0' }}>
          <Table headers={['CLIENT','COMPANY','SERVICE','BUDGET','TIMELINE','STATUS','DATE','ACTIONS']}
            empty={filtered.length === 0 ? 'No quotes match your filter.' : null}>
            {filtered.map(q => (
              <Tr key={q.id} onClick={() => setViewTarget(q)}>
                <Td>
                  <div style={{ fontWeight: 600, color: 'var(--text)' }}>{q.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{q.email}</div>
                </Td>
                <Td>{q.company || '—'}</Td>
                <Td>{q.service}</Td>
                <Td>{q.budget}</Td>
                <Td>{q.timeline}</Td>
                <Td><Badge color={statusColor(q.status)}>{q.status}</Badge></Td>
                <Td>{q.date}</Td>
                <Td>
                  <div style={{ display: 'flex', gap: 6 }} onClick={e => e.stopPropagation()}>
                    <Btn variant="outline" size="sm" onClick={() => setViewTarget(q)}>View</Btn>
                    <Btn variant="primary" size="sm" onClick={() => onCreateInvoice(q)}>Invoice</Btn>
                  </div>
                </Td>
              </Tr>
            ))}
          </Table>
        </div>
      </Card>

      {/* Detail Modal */}
      {viewTarget && (
        <Modal open={!!viewTarget} onClose={() => setViewTarget(null)}
          title={viewTarget.name}
          subtitle={`${viewTarget.company} · ${viewTarget.date}`}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            {[['EMAIL', viewTarget.email], ['PHONE', viewTarget.phone], ['SERVICE', viewTarget.service], ['BUDGET', viewTarget.budget], ['TIMELINE', viewTarget.timeline], ['SOURCE', viewTarget.hearAbout]].map(([l, v]) => (
              <div key={l}>
                <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 4 }}>{l}</div>
                <div style={{ fontSize: 14, color: 'var(--text)', fontWeight: 500 }}>{v}</div>
              </div>
            ))}
            <div style={{ gridColumn: '1/-1' }}>
              <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 8 }}>PROJECT DESCRIPTION</div>
              <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 10, padding: 14 }}>{viewTarget.desc}</div>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 10 }}>UPDATE STATUS</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {QUOTE_STATUSES.map(s => (
                <Chip key={s} label={s} selected={viewTarget.status === s} onClick={() => handleStatus(viewTarget.id, s)} />
              ))}
            </div>
          </div>

          <ModalActions>
            <Btn variant="ghost" onClick={() => setViewTarget(null)}>Close</Btn>
            <Btn variant="primary" onClick={() => { onCreateInvoice(viewTarget); setViewTarget(null); }}>Generate Invoice →</Btn>
          </ModalActions>
        </Modal>
      )}
    </div>
  );
}
