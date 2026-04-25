import { useState } from 'react';
import { Btn, Modal, ModalActions, Input, UploadZone, Card, FullCol, FormGrid } from '../components/UI';

function PreviewItem({ item, onEdit, onDelete }) {
  return (
    <div style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 18, padding: '16px', display: 'flex', flexDirection: 'column', gap: 12,
      transition: 'border-color 0.2s',
    }}>
      <div style={{ height: 100, borderRadius: 12, overflow: 'hidden', background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {item.url ? (
          item.url.match(/\.(mp4|webm|ogg)$/i) ?
            <video src={item.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> :
            <img src={item.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : <div style={{ fontSize: 20 }}>🖼️</div>}
      </div>
      <div style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Btn variant="ghost" size="sm" onClick={() => onEdit(item)} style={{ flex: 1 }}>✏️ Edit</Btn>
        <Btn variant="danger" size="sm" onClick={() => onDelete(item.id)} style={{ padding: '5px 10px' }}>🗑️</Btn>
      </div>
    </div>
  );
}

export default function HomePagePreview({ items, onSave, showToast }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState({ label: '', url: '' });

  const openAdd = () => {
    setEditTarget(null);
    setForm({ label: '', url: '' });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditTarget(item);
    setForm({ label: item.label, url: item.url });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.label.trim() || !form.url.trim()) {
      showToast('Please provide both label and media URL', 'error');
      return;
    }

    let updatedItems;
    if (editTarget) {
      updatedItems = items.map(it => (it._id || it.id) === editTarget._id || (it._id || it.id) === editTarget.id ? { ...it, ...form } : it);
      showToast('Item updated!');
    } else {
      updatedItems = [...items, { id: Date.now(), ...form }];
      showToast('Item added!');
    }

    onSave(updatedItems);
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this preview item?')) return;
    onSave(items.filter(it => (it._id || it.id) !== id));
    showToast('Item deleted', 'error');
  };

  return (
    <div className="admin-page-container" style={{ animation: 'fadeUp 0.35s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>Home Page Preview</div>
          <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 2 }}>Manage "Crafted with Obsession" section</div>
        </div>
        <Btn variant="primary" onClick={openAdd}>+ Add Item</Btn>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
        {items.map(item => (
          <PreviewItem key={item._id || item.id} item={item} onEdit={openEdit} onDelete={handleDelete} />
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}
             title={editTarget ? 'Edit Preview Item' : 'Add Preview Item'}>
        <FormGrid>
          <FullCol>
            <Input label="LABEL" required value={form.label} onChange={e => setForm(f => ({...f, label: e.target.value}))} placeholder="e.g. Web Design" />
          </FullCol>
          <FullCol>
            <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 6 }}>MEDIA (Image/Video)</div>
            <UploadZone onFile={url => setForm(f => ({...f, url}))} preview={form.url} />
          </FullCol>
        </FormGrid>
        <ModalActions>
          <Btn variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Btn>
          <Btn variant="primary" onClick={handleSave}>{editTarget ? 'Update Item ✓' : 'Add Item ✓'}</Btn>
        </ModalActions>
      </Modal>
    </div>
  );
}
