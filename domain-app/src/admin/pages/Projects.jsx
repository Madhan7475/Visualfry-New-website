import { useState } from 'react';
import { Btn, Badge, statusColor, Card, Modal, ModalActions, Input, Select, ProgressBar, FormGrid, FullCol, Table, Td, Tr, Chip } from '../components/UI';
import { SERVICES, TEAM_MEMBERS, PROJECT_STATUSES, PRIORITIES } from '../data/seed';

const emptyForm = { name: '', client: '', service: SERVICES[0], pm: TEAM_MEMBERS[0], budget: '', due: '', status: 'Planning', priority: 'Medium', progress: 0 };

export default function Projects({ projects, onAdd, onEdit, onDelete, showToast }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [form, setForm] = useState(emptyForm);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target ? e.target.value : e }));

  const filtered = filterStatus === 'All' ? projects : projects.filter(p => p.status === filterStatus);

  const openAdd = () => { setEditTarget(null); setForm({ ...emptyForm, due: '' }); setModalOpen(true); };
  const openEdit = (p) => { setEditTarget(p); setForm({ name: p.name, client: p.client, service: p.service, pm: p.pm, budget: p.budget, due: p.due, status: p.status, priority: p.priority, progress: p.progress }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.name.trim()) { showToast('Enter project name', 'error'); return; }
    const payload = { ...form, progress: Number(form.progress) };
    if (editTarget) { onEdit({ ...editTarget, ...payload }); showToast('Project updated!'); }
    else { onAdd(payload); showToast('Project created!'); }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this project?')) return;
    onDelete(id);
    showToast('Project deleted', 'error');
  };

  const priorityColor = (p) => p === 'High' ? 'red' : p === 'Medium' ? 'orange' : 'purple';
  const isOverdue = (p) => new Date(p.due) < new Date() && p.status !== 'Completed';

  return (
    <div className="admin-page-container" style={{ animation: 'fadeUp 0.35s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>Projects</div>
          <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 2 }}>
            {projects.filter(p => p.status !== 'Completed').length} active · {projects.filter(p => p.status === 'Completed').length} completed
          </div>
        </div>
        <Btn variant="primary" onClick={openAdd}>+ New Project</Btn>
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {['All', ...PROJECT_STATUSES].map(s => (
          <Chip key={s} label={s} selected={filterStatus === s} onClick={() => setFilterStatus(s)} />
        ))}
      </div>

      <Card style={{ padding: 0 }}>
        <Table headers={['PROJECT','SERVICE','PM','PROGRESS','STATUS','PRIORITY','BUDGET','DUE DATE','ACTIONS']}
          empty={filtered.length === 0 ? 'No projects match this filter.' : null}>
          {filtered.map(p => (
            <Tr key={p.id}>
              <Td>
                <div style={{ fontWeight: 600, color: 'var(--text)' }}>{p.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{p.client}</div>
              </Td>
              <Td>{p.service}</Td>
              <Td>{p.pm}</Td>
              <Td><ProgressBar value={p.progress} /></Td>
              <Td><Badge color={statusColor(p.status)}>{p.status}</Badge></Td>
              <Td><Badge color={priorityColor(p.priority)}>{p.priority}</Badge></Td>
              <Td>{p.budget}</Td>
              <Td style={{ color: isOverdue(p) ? 'var(--red)' : 'var(--text2)' }}>
                {p.due} {isOverdue(p) && '⚠'}
              </Td>
              <Td>
                <div style={{ display: 'flex', gap: 6 }}>
                  <Btn variant="ghost" size="sm" onClick={() => openEdit(p)}>✏️</Btn>
                  <Btn variant="danger" size="sm" onClick={() => handleDelete(p.id)}>🗑️</Btn>
                </div>
              </Td>
            </Tr>
          ))}
        </Table>
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}
        title={editTarget ? 'Edit Project' : 'New Project'}
        subtitle={editTarget ? editTarget.name : 'Add a new client project'}>
        <FormGrid>
          <Input label="PROJECT NAME" required value={form.name} onChange={set('name')} placeholder="Website Redesign" />
          <Input label="CLIENT NAME" value={form.client} onChange={set('client')} placeholder="Client Co. Pvt. Ltd." />
          <Select label="SERVICE" value={form.service} onChange={set('service')} options={SERVICES} />
          <Select label="PROJECT MANAGER" value={form.pm} onChange={set('pm')} options={TEAM_MEMBERS} />
          <Input label="BUDGET" value={form.budget} onChange={set('budget')} placeholder="₹1,20,000" />
          <Input label="DUE DATE" type="date" value={form.due} onChange={set('due')} />
          <Select label="STATUS" value={form.status} onChange={set('status')} options={PROJECT_STATUSES} />
          <Select label="PRIORITY" value={form.priority} onChange={set('priority')} options={PRIORITIES} />
          <FullCol>
            <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 8 }}>
              PROGRESS: {form.progress}%
            </div>
            <input type="range" min="0" max="100" value={form.progress}
              onChange={e => setForm(f => ({ ...f, progress: e.target.value }))}
              style={{ width: '100%', accentColor: 'var(--purple)', cursor: 'pointer' }} />
          </FullCol>
        </FormGrid>
        <ModalActions>
          <Btn variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Btn>
          <Btn variant="primary" onClick={handleSave}>{editTarget ? 'Save Changes ✓' : 'Create Project ✓'}</Btn>
        </ModalActions>
      </Modal>
    </div>
  );
}
