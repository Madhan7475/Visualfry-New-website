import { useState, useRef } from 'react';
import { Btn, Badge, statusColor, Card, Modal, ModalActions, Input, Select, fmtCurrency, FormGrid, FullCol, Table, Td, Tr, SectionLabel } from '../components/UI';
import { INVOICE_STATUSES, SERVICES } from '../data/seed';

function InvoicePreview({ inv }) {
  const subtotal = inv.items.reduce((a, b) => a + b.qty * b.rate, 0);
  const gst = Math.round(subtotal * inv.tax / 100);
  const total = subtotal + gst;
  const statusColors = { Paid: '#2e7d5e', Pending: '#a06700', Draft: '#555' };
  const statusBgs = { Paid: '#e8fff5', Pending: '#fff8e1', Draft: '#f5f5f5' };

  return (
    <div id="invoice-print" style={{ background: '#fff', color: '#111', borderRadius: 12, padding: 36, fontFamily: "'Poppins', sans-serif" }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#7b2d8b', marginBottom: 4 }}>Visualfry Studio</div>
          <div style={{ fontSize: 11, color: '#555', lineHeight: 1.7 }}>
            Bangalore, Karnataka, India<br />
            GST: 29XXXXX1234X1ZX<br />
            madhan@visualfry.com · +91 97315 60306
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ background: '#f3e5ff', color: '#7b2d8b', padding: '3px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, display: 'inline-block', marginBottom: 6 }}>INVOICE</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{inv.id}</div>
          <div style={{ fontSize: 11, color: '#555', marginTop: 6 }}>Issue: {inv.date}</div>
          <div style={{ fontSize: 11, color: '#555' }}>Due: {inv.due}</div>
          <div style={{ marginTop: 8 }}>
            <span style={{ background: statusBgs[inv.status] || '#f5f5f5', color: statusColors[inv.status] || '#555', padding: '3px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
              {inv.status?.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
      {/* Bill to */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, color: '#888', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 4 }}>BILL TO</div>
        <div style={{ fontSize: 15, fontWeight: 700 }}>{inv.client}</div>
        <div style={{ fontSize: 13, color: '#555' }}>{inv.email}</div>
        <div style={{ fontSize: 12, color: '#777', marginTop: 2 }}>Project: {inv.project}</div>
      </div>
      {/* Items table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 20 }}>
        <thead>
          <tr>
            {['DESCRIPTION','QTY','RATE','AMOUNT'].map((h, i) => (
              <th key={h} style={{ background: '#7b2d8b', color: '#fff', padding: '10px 14px', fontSize: 11, letterSpacing: '0.08em', textAlign: i === 0 ? 'left' : 'right' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {inv.items.map((item, i) => (
            <tr key={i}>
              <td style={{ padding: '11px 14px', borderBottom: '1px solid #f0e6ff', fontSize: 13, color: '#333' }}>{item.desc}</td>
              <td style={{ padding: '11px 14px', borderBottom: '1px solid #f0e6ff', fontSize: 13, color: '#333', textAlign: 'right' }}>{item.qty}</td>
              <td style={{ padding: '11px 14px', borderBottom: '1px solid #f0e6ff', fontSize: 13, color: '#333', textAlign: 'right' }}>{fmtCurrency(item.rate)}</td>
              <td style={{ padding: '11px 14px', borderBottom: '1px solid #f0e6ff', fontSize: 13, fontWeight: 600, color: '#333', textAlign: 'right' }}>{fmtCurrency(item.qty * item.rate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Totals */}
      <div style={{ maxWidth: 260, marginLeft: 'auto' }}>
        {[['Subtotal', fmtCurrency(subtotal)], [`GST (${inv.tax}%)`, fmtCurrency(gst)]].map(([l, v]) => (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, color: '#555', borderBottom: '1px solid #f5f5f5' }}>
            <span>{l}</span><span>{v}</span>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontWeight: 800, fontSize: 18, color: '#7b2d8b' }}>
          <span>Total</span><span>{fmtCurrency(total)}</span>
        </div>
      </div>
      {/* Footer */}
      <div style={{ marginTop: 32, paddingTop: 16, borderTop: '1px solid #eee', fontSize: 11, color: '#aaa', textAlign: 'center' }}>
        Thank you for your business · Payment due within 15 days · Visualfry Studio, Bangalore
      </div>
    </div>
  );
}

const emptyItem = () => ({ desc: '', qty: 1, rate: 0 });

export default function Invoices({ invoices, onAdd, onStatusChange, initialQuote, onClearQuote, showToast }) {
  const [previewTarget, setPreviewTarget] = useState(null);
  const [newModalOpen, setNewModalOpen] = useState(!!initialQuote);
  const [form, setForm] = useState({
    client: initialQuote?.name || '',
    email: initialQuote?.email || '',
    project: initialQuote?.service || '',
    tax: 18,
    due: '',
    status: 'Draft',
    items: [emptyItem()],
  });

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target ? e.target.value : e }));
  const setItem = (i, k, v) => setForm(f => { const items = [...f.items]; items[i] = { ...items[i], [k]: v }; return { ...f, items }; });
  const addItem = () => setForm(f => ({ ...f, items: [...f.items, emptyItem()] }));
  const removeItem = (i) => setForm(f => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));

  const subtotal = form.items.reduce((a, b) => a + (Number(b.qty) * Number(b.rate)), 0);
  const gst = Math.round(subtotal * form.tax / 100);
  const total = subtotal + gst;

  const handleOpenNew = () => {
    setForm({ client: '', email: '', project: '', tax: 18, due: '', status: 'Draft', items: [emptyItem()] });
    setNewModalOpen(true);
  };

  const handleSave = () => {
    if (!form.client.trim()) { showToast('Enter client name', 'error'); return; }
    const invId = 'INV-' + String(invoices.length + 1).padStart(3, '0');
    onAdd({
      id: invId, client: form.client, email: form.email, project: form.project,
      amount: subtotal, tax: Number(form.tax), status: form.status,
      date: new Date().toISOString().slice(0, 10), due: form.due,
      items: form.items.filter(i => i.desc),
    });
    setNewModalOpen(false);
    if (onClearQuote) onClearQuote();
    showToast(`Invoice ${invId} created!`);
  };

  const cycleStatus = (id) => {
    const inv = invoices.find(i => i.id === id);
    const next = { Draft: 'Pending', Pending: 'Paid', Paid: 'Draft' }[inv.status] || 'Draft';
    onStatusChange(id, next);
    showToast(`Marked as ${next}`);
  };

  const handlePrint = () => window.print();

  const totalPaid = invoices.filter(i => i.status === 'Paid').reduce((a, b) => a + Math.round(b.amount * (1 + b.tax / 100)), 0);
  const totalPending = invoices.filter(i => i.status === 'Pending').reduce((a, b) => a + Math.round(b.amount * (1 + b.tax / 100)), 0);

  return (
    <div className="admin-page-container" style={{ animation: 'fadeUp 0.35s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>Invoices</div>
          <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 2 }}>
            {invoices.length} invoices · {fmtCurrency(totalPaid)} collected · {fmtCurrency(totalPending)} pending
          </div>
        </div>
        <Btn variant="primary" onClick={handleOpenNew}>+ New Invoice</Btn>
      </div>

      <Card style={{ padding: 0 }}>
        <Table headers={['INV #','CLIENT','PROJECT','SUBTOTAL','GST','TOTAL','STATUS','DUE','ACTIONS']}
          empty={invoices.length === 0 ? 'No invoices yet.' : null}>
          {invoices.map(inv => {
            const sub = inv.items.reduce((a, b) => a + b.qty * b.rate, 0) || inv.amount;
            const g = Math.round(sub * inv.tax / 100);
            const tot = sub + g;
            return (
              <Tr key={inv.id}>
                <Td><span style={{ fontWeight: 700, color: 'var(--accent)', fontSize: 13 }}>{inv.id}</span></Td>
                <Td>
                  <div style={{ fontWeight: 600, color: 'var(--text)' }}>{inv.client}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{inv.email}</div>
                </Td>
                <Td>{inv.project}</Td>
                <Td>{fmtCurrency(sub)}</Td>
                <Td>{fmtCurrency(g)}</Td>
                <Td><strong style={{ color: 'var(--accent)' }}>{fmtCurrency(tot)}</strong></Td>
                <Td><Badge color={statusColor(inv.status)}>{inv.status}</Badge></Td>
                <Td style={{ color: new Date(inv.due) < new Date() && inv.status !== 'Paid' ? 'var(--red)' : 'var(--text2)' }}>
                  {inv.due}
                </Td>
                <Td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <Btn variant="outline" size="sm" onClick={() => setPreviewTarget(inv)}>Preview</Btn>
                    <Btn variant="ghost" size="sm" onClick={() => cycleStatus(inv.id)} title="Cycle status">⚡</Btn>
                  </div>
                </Td>
              </Tr>
            );
          })}
        </Table>
      </Card>

      {/* Preview Modal */}
      {previewTarget && (
        <Modal open={!!previewTarget} onClose={() => setPreviewTarget(null)}
          title="Invoice Preview" subtitle={`${previewTarget.id} · ${previewTarget.client}`} width={680}>
          <InvoicePreview inv={previewTarget} />
          <ModalActions>
            <Btn variant="ghost" onClick={() => setPreviewTarget(null)}>Close</Btn>
            <Btn variant="primary" onClick={handlePrint}>🖨 Print / Save PDF</Btn>
          </ModalActions>
        </Modal>
      )}

      {/* New Invoice Modal */}
      <Modal open={newModalOpen} onClose={() => { setNewModalOpen(false); if (onClearQuote) onClearQuote(); }}
        title="New Invoice" subtitle="Create and send an invoice" width={640}>
        <FormGrid>
          <Input label="CLIENT NAME" required value={form.client} onChange={set('client')} placeholder="Client Name" />
          <Input label="CLIENT EMAIL" value={form.email} onChange={set('email')} placeholder="client@email.com" type="email" />
          <FullCol><Input label="PROJECT / SERVICE" value={form.project} onChange={set('project')} placeholder="Web Design Project" /></FullCol>
        </FormGrid>

        <SectionLabel>LINE ITEMS</SectionLabel>
        {/* Headers */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 60px 110px 32px', gap: 8, marginBottom: 6 }}>
          {['Description','Qty','Rate (₹)',''].map(h => (
            <div key={h} style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.1em', fontWeight: 600 }}>{h}</div>
          ))}
        </div>
        {form.items.map((item, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 60px 110px 32px', gap: 8, marginBottom: 8, alignItems: 'center' }}>
            <input value={item.desc} onChange={e => setItem(i, 'desc', e.target.value)}
              placeholder="Service description"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 12px', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: 12, outline: 'none' }} />
            <input type="number" value={item.qty} onChange={e => setItem(i, 'qty', e.target.value)} min="1"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 10px', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: 12, outline: 'none' }} />
            <input type="number" value={item.rate} onChange={e => setItem(i, 'rate', e.target.value)} min="0"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 10px', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: 12, outline: 'none' }} />
            <Btn variant="danger" size="sm" onClick={() => removeItem(i)} style={{ width: 32, height: 32, padding: 0, justifyContent: 'center' }} disabled={form.items.length === 1}>✕</Btn>
          </div>
        ))}
        <Btn variant="ghost" size="sm" onClick={addItem} style={{ marginBottom: 20 }}>+ Add Line Item</Btn>

        {/* Totals preview */}
        <div style={{ background: 'rgba(155,93,229,0.06)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 18px', marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text2)', marginBottom: 6 }}>
            <span>Subtotal</span><span>{fmtCurrency(subtotal)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text2)', marginBottom: 6 }}>
            <span>GST ({form.tax}%)</span><span>{fmtCurrency(gst)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800, color: 'var(--accent)', marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
            <span>Total</span><span>{fmtCurrency(total)}</span>
          </div>
        </div>

        <FormGrid>
          <Input label="GST %" type="number" value={form.tax} onChange={set('tax')} />
          <Input label="DUE DATE" type="date" value={form.due} onChange={set('due')} />
          <Select label="STATUS" value={form.status} onChange={set('status')} options={INVOICE_STATUSES} />
        </FormGrid>

        <ModalActions>
          <Btn variant="ghost" onClick={() => { setNewModalOpen(false); if (onClearQuote) onClearQuote(); }}>Cancel</Btn>
          <Btn variant="primary" onClick={handleSave}>Create Invoice ✓</Btn>
        </ModalActions>
      </Modal>

      {/* Print styles */}
      <style>{`
        @media print {
          body > * { display: none !important; }
          #invoice-print { display: block !important; }
        }
      `}</style>
    </div>
  );
}
