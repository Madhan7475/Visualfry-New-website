import { useState } from 'react';
import { Btn, Modal, ModalActions, Input, Select, UploadZone, Card, FullCol, FormGrid } from '../components/UI';
import { SERVICES, BG_GRADIENTS } from '../data/seed';

function WorkCard({ work, onEdit, onDelete, onToggleFeatured }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{
      background: 'var(--bg2)', border: `1px solid ${hovered ? 'rgba(155,93,229,0.35)' : 'var(--border)'}`,
      borderRadius: 18, overflow: 'hidden', transition: 'border-color 0.2s',
    }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {/* Thumbnail */}
      <div style={{ height: 130, background: work.thumbnail ? `url(${work.thumbnail}) center/cover` : (work.bg || 'var(--bg3)'), position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderBottom: '1px solid var(--border)' }}>
        {!work.thumbnail && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div style={{ fontSize: 24, opacity: 0.3 }}>🖼️</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}>NO IMAGE</div>
          </div>
        )}
        {work.featured && (
          <span style={{
            position: 'absolute', top: 10, left: 10,
            background: 'rgba(255,215,0,0.15)', border: '1px solid rgba(255,215,0,0.3)',
            color: 'var(--yellow)', borderRadius: 20, padding: '2px 10px',
            fontSize: 10, fontWeight: 700,
          }}>★ Featured</span>
        )}
        <div style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', borderRadius: 20, padding: '3px 10px', fontSize: 10, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
          {work.category}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '16px 18px' }}>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 3 }}>{work.title}</div>
        <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 10 }}>{work.date}</div>
        <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 10, lineHeight: 1.4 }}>{work.desc || 'No description provided for this project.'}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
          {work.tags.map(t => (
            <span key={t} style={{ padding: '2px 9px', borderRadius: 20, border: '1px solid rgba(155,93,229,0.25)', fontSize: 10, color: 'var(--accent)' }}>{t}</span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn variant="ghost" size="sm" onClick={() => onEdit(work)} style={{ flex: 1 }}>✏️ Edit</Btn>
          <Btn variant="ghost" size="sm" onClick={() => onToggleFeatured(work.id)} style={{ padding: '5px 10px' }} title={work.featured ? 'Unfeature' : 'Feature'}>⭐</Btn>
          <Btn variant="danger" size="sm" onClick={() => onDelete(work.id)} style={{ padding: '5px 10px' }}>🗑️</Btn>
        </div>
      </div>
    </div>
  );
}

export default function Works({ works, onAdd, onEdit, onDelete, onToggleFeatured, showToast }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState({ title: '', category: SERVICES[0], desc: '', tags: '', date: '', thumbnail: '', challenge: '', solution: '', results: '', gallery: [] });

  const openAdd = () => {
    setEditTarget(null);
    setForm({
      title: '',
      category: SERVICES[0],
      desc: '',
      tags: '',
      date: new Date().toISOString().slice(0,10),
      thumbnail: '',
      challenge: '',
      solution: '',
      results: '',
      gallery: []
    });
    setModalOpen(true);
  };

  const openEdit = (work) => {
    setEditTarget(work);
    setForm({
      title: work.title,
      category: work.category,
      desc: work.desc,
      tags: work.tags.join(', '),
      date: work.date,
      thumbnail: work.thumbnail || '',
      challenge: work.challenge || '',
      solution: work.solution || '',
      results: work.results || '',
      gallery: work.gallery || []
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.title.trim()) { showToast('Please enter a title', 'error'); return; }
    const payload = {
      title: form.title, category: form.category, desc: form.desc,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      date: form.date, thumbnail: form.thumbnail,
      challenge: form.challenge, solution: form.solution, results: form.results,
      gallery: form.gallery,
    };
    if (editTarget) {
      onEdit({ ...editTarget, ...payload });
      showToast('Work updated!');
    } else {
      onAdd({ ...payload, bg: BG_GRADIENTS[Math.floor(Math.random() * BG_GRADIENTS.length)], featured: false });
      showToast('Work added to portfolio!');
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this work from portfolio?')) return;
    onDelete(id);
    showToast('Work deleted', 'error');
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target ? e.target.value : e }));

  return (
    <div className="admin-page-container" style={{ animation: 'fadeUp 0.35s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>Our Works</div>
          <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 2 }}>{works.length} projects · {works.filter(w=>w.featured).length} featured</div>
        </div>
        <Btn variant="primary" onClick={openAdd}>+ Add Work</Btn>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 16, justifyContent: 'center' }}>
        {works.map(w => (
          <WorkCard key={w._id || w.id} work={w} onEdit={openEdit} onDelete={handleDelete} onToggleFeatured={(id) => { onToggleFeatured(id); showToast(works.find(x=>(x._id || x.id)===id)?.featured ? 'Removed from featured' : 'Marked as featured!'); }} />
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}
        title={editTarget ? 'Edit Work' : 'Add New Work'}
        subtitle={editTarget ? 'Update portfolio project' : 'Add a project to your portfolio'}>
        <FormGrid>
          <Input label="PROJECT TITLE" required value={form.title} onChange={set('title')} placeholder="BrandForge Identity" />
          <Select label="CATEGORY" value={form.category} onChange={set('category')} options={SERVICES} />
          <FullCol><Input label="DESCRIPTION" value={form.desc} onChange={set('desc')} placeholder="Describe the project..." rows={3} /></FullCol>
          <Input label="TAGS (comma-separated)" value={form.tags} onChange={set('tags')} placeholder="Branding, Logo, Strategy" />
          <Input label="DATE" type="date" value={form.date} onChange={set('date')} />
          <FullCol>
            <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 6 }}>THUMBNAIL IMAGE</div>
            <UploadZone onFile={(src) => setForm(f => ({ ...f, thumbnail: src }))} preview={form.thumbnail} />
          </FullCol>
          <FullCol><Input label="THE CHALLENGE" value={form.challenge} onChange={set('challenge')} placeholder="What was the main problem?" rows={3} /></FullCol>
          <FullCol><Input label="THE SOLUTION" value={form.solution} onChange={set('solution')} placeholder="How did you solve it?" rows={3} /></FullCol>
          <FullCol><Input label="THE IMPACT / RESULTS" value={form.results} onChange={set('results')} placeholder="What was the outcome?" rows={3} /></FullCol>
          <FullCol>
            <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 6 }}>PROJECT GALLERY (Images/Videos)</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              {form.gallery.map((url, i) => (
                <div key={i} style={{ position: 'relative', width: 60, height: 60, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <img src={url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div onClick={() => setForm(f => ({ ...f, gallery: f.gallery.filter((_, idx) => idx !== i) }))}
                       style={{ position: 'absolute', top: 2, right: 2, background: 'red', color: 'white', fontSize: 10, borderRadius: '50%', width: 14, height: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>×</div>
                </div>
              ))}
            </div>
            <UploadZone onFile={(src) => setForm(f => ({ ...f, gallery: [...f.gallery, src] }))} preview={null} />
          </FullCol>
        </FormGrid>
        <ModalActions>
          <Btn variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Btn>
          <Btn variant="primary" onClick={handleSave}>{editTarget ? 'Update Work ✓' : 'Save Work ✓'}</Btn>
        </ModalActions>
      </Modal>
    </div>
  );
}
