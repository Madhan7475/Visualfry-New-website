import { useState, useCallback, useEffect } from 'react';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Works from './pages/Works';
import HomePagePreview from './pages/HomePagePreview';
import Quotes from './pages/Quotes';
import Contacts from './pages/Contacts';
import Projects from './pages/Projects';
import Invoices from './pages/Invoices';
import Sidebar from './components/Sidebar';
import { Toast } from './components/UI';

import {
  initialWorks, initialQuotes, initialContacts,
  initialProjects, initialInvoices,
} from './data/seed';

const API_BASE = 'http://localhost:5000/api';

export default function AdminApp() {
  const [authed, setAuthed] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('vf_admin_authed') === 'true';
  });
  const [page, setPage] = useState('dashboard');

  const [works, setWorks] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [homePreview, setHomePreview] = useState([]);
  const [invoiceFromQuote, setInvoiceFromQuote] = useState(null);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 3000);
  }, []);

  // Initial Data Fetch
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [wRes, qRes, cRes, pRes, iRes, hRes] = await Promise.all([
          fetch(`${API_BASE}/works`),
          fetch(`${API_BASE}/quotes`),
          fetch(`${API_BASE}/contacts`),
          fetch(`${API_BASE}/projects`),
          fetch(`${API_BASE}/invoices`),
          fetch(`${API_BASE}/home-preview`),
        ]);

        setWorks(await wRes.json());
        setQuotes(await qRes.json());
        setContacts(await cRes.json());
        setProjects(await pRes.json());
        setInvoices(await iRes.json());
        setHomePreview(await hRes.json());
      } catch (e) {
        console.error('Failed to fetch admin data:', e);
        showToast('Error loading data from server', 'error');
      }
    };
    fetchData();
  }, [showToast]);

  useEffect(() => {
    const savePreview = async () => {
      if (homePreview.length === 0) return;
      try {
        await fetch(`${API_BASE}/home-preview`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items: homePreview }),
        });
      } catch (e) {
        showToast('Failed to save to database', 'error');
      }
    };
    savePreview();
  }, [homePreview, showToast]);

  const navigate = (p) => setPage(p);

  // --- Async Operations ---

  const addWork = async (w) => {
    try {
      const res = await fetch(`${API_BASE}/works`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(w),
      });
      const newItem = await res.json();
      setWorks(prev => [...prev, newItem]);
      showToast('Work added successfully');
    } catch (e) {
      showToast('Failed to add work', 'error');
    }
  };

  const editWork = async (w) => {
    try {
      const res = await fetch(`${API_BASE}/works/${w._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(w),
      });
      const updatedItem = await res.json();
      setWorks(prev => prev.map(x => x._id === w._id ? updatedItem : x));
      showToast('Work updated successfully');
    } catch (e) {
      showToast('Failed to update work', 'error');
    }
  };

  const deleteWork = async (id) => {
    try {
      await fetch(`${API_BASE}/works/${id}`, { method: 'DELETE' });
      setWorks(prev => prev.filter(x => x._id !== id));
      showToast('Work deleted successfully');
    } catch (e) {
      showToast('Failed to delete work', 'error');
    }
  };

  const toggleFeatured = async (id) => {
    const work = works.find(x => x._id === id);
    if (!work) return;
    try {
      const res = await fetch(`${API_BASE}/works/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...work, featured: !work.featured }),
      });
      const updated = await res.json();
      setWorks(prev => prev.map(x => x._id === id ? updated : x));
    } catch (e) {
      showToast('Failed to toggle featured', 'error');
    }
  };

  const changeQuoteStatus = async (id, status) => {
    const quote = quotes.find(q => q._id === id);
    if (!quote) return;
    try {
      const res = await fetch(`${API_BASE}/quotes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...quote, status }),
      });
      const updated = await res.json();
      setQuotes(prev => prev.map(q => q._id === id ? updated : q));
    } catch (e) {
      showToast('Failed to update quote status', 'error');
    }
  };

  const createInvoiceFromQuote = (q) => { setInvoiceFromQuote(q); setPage('invoices'); };

  const markContactRead = async (id) => {
    const contact = contacts.find(c => c._id === id);
    if (!contact) return;
    try {
      const res = await fetch(`${API_BASE}/contacts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...contact, status: 'Read' }),
      });
      const updated = await res.json();
      setContacts(prev => prev.map(c => c._id === id ? updated : c));
    } catch (e) {
      showToast('Failed to mark as read', 'error');
    }
  };

  const deleteContact = async (id) => {
    try {
      await fetch(`${API_BASE}/contacts/${id}`, { method: 'DELETE' });
      setContacts(prev => prev.filter(c => c._id !== id));
      showToast('Contact deleted');
    } catch (e) {
      showToast('Failed to delete contact', 'error');
    }
  };

  const addProject = async (p) => {
    try {
      const res = await fetch(`${API_BASE}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p),
      });
      const newItem = await res.json();
      setProjects(prev => [...prev, newItem]);
      showToast('Project added');
    } catch (e) {
      showToast('Failed to add project', 'error');
    }
  };

  const editProject = async (p) => {
    try {
      const res = await fetch(`${API_BASE}/projects/${p._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p),
      });
      const updated = await res.json();
      setProjects(prev => prev.map(x => x._id === p._id ? updated : x));
      showToast('Project updated');
    } catch (e) {
      showToast('Failed to update project', 'error');
    }
  };

  const deleteProject = async (id) => {
    try {
      await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE' });
      setProjects(prev => prev.filter(x => x._id !== id));
      showToast('Project deleted');
    } catch (e) {
      showToast('Failed to delete project', 'error');
    }
  };

  const addInvoice = async (inv) => {
    try {
      const res = await fetch(`${API_BASE}/invoices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inv),
      });
      const newItem = await res.json();
      setInvoices(prev => [...prev, newItem]);
      showToast('Invoice added');
    } catch (e) {
      showToast('Failed to add invoice', 'error');
    }
  };

  const changeInvoiceStatus = async (id, status) => {
    const invoice = invoices.find(i => i._id === id);
    if (!invoice) return;
    try {
      const res = await fetch(`${API_BASE}/invoices/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...invoice, status }),
      });
      const updated = await res.json();
      setInvoices(prev => prev.map(i => i._id === id ? updated : i));
    } catch (e) {
      showToast('Failed to update invoice status', 'error');
    }
  };

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return (
        <Dashboard data={{ quotes, projects, invoices, contacts }} onNav={navigate} />
      );
      case 'works': return (
        <Works works={works} onAdd={addWork} onEdit={editWork} onDelete={deleteWork} onToggleFeatured={toggleFeatured} showToast={showToast} />
      );
      case 'home-preview': return (
        <HomePagePreview items={homePreview} onSave={setHomePreview} showToast={showToast} />
      );
      case 'quotes': return (
        <Quotes quotes={quotes} onStatusChange={changeQuoteStatus} onCreateInvoice={createInvoiceFromQuote} showToast={showToast} />
      );
      case 'contacts': return (
        <Contacts contacts={contacts} onMarkRead={markContactRead} onDelete={deleteContact} showToast={showToast} />
      );
      case 'projects': return (
        <Projects projects={projects} onAdd={addProject} onEdit={editProject} onDelete={deleteProject} showToast={showToast} />
      );
      case 'invoices': return (
        <Invoices
          invoices={invoices} onAdd={addInvoice} onStatusChange={changeInvoiceStatus}
          initialQuote={invoiceFromQuote}
          onClearQuote={() => setInvoiceFromQuote(null)}
          showToast={showToast}
        />
      );
      default: return null;
    }
  };

  if (!authed) {
    return (
      <div className="vf-admin">
        <LoginPage onLogin={() => setAuthed(true)} />
      </div>
    );
  }

  return (
    <div className="vf-admin" style={{ display: 'flex' }}>
      <Sidebar
        page={page} onNav={navigate}
        quotes={quotes} contacts={contacts}
        onLogout={() => setAuthed(false)}
      />
      <main style={{ marginLeft: 240, padding: '32px 32px', minHeight: '100vh', flex: 1, maxWidth: 'calc(100vw - 240px)' }}>
        {renderPage()}
      </main>
      <Toast message={toast.message} type={toast.type} visible={toast.visible} />
    </div>
  );
}
