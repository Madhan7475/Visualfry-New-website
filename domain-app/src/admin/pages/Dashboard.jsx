import { StatCard, Card, Badge, statusColor, fmtCurrency, Table, Td, Tr, Btn } from '../components/UI';

export default function Dashboard({ data, onNav }) {
  const { quotes, projects, invoices, contacts } = data;
  const totalRevenue = invoices.filter(i => i.status === 'Paid').reduce((a, b) => a + b.amount, 0);
  const pendingCount = invoices.filter(i => i.status === 'Pending').length;
  const activeProjects = projects.filter(p => p.status !== 'Completed').length;
  const newQuotes = quotes.filter(q => q.status === 'New').length;

  const barHeights = [55, 72, 65, 88, 70, 92, 80];
  const barLabels = ['W1','W2','W3','W4','W5','W6','W7'];

  const breakdown = [
    { label: 'Web Design', pct: 38, color: '#9b5de5' },
    { label: 'Video', pct: 25, color: '#e040fb' },
    { label: 'Motion', pct: 18, color: '#7c4dff' },
    { label: 'Graphic', pct: 12, color: '#c77dff' },
    { label: 'Other', pct: 7, color: '#7b2d8b' },
  ];

  return (
    <div className="admin-page-container" style={{ animation: 'fadeUp 0.35s ease' }}>
      {/* Topbar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>Dashboard</div>
          <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 2 }}>Welcome back, Madhan. Here's what's happening.</div>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text3)', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', borderRadius: 10, padding: '7px 14px' }}>
          📅 {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard label="TOTAL REVENUE" value={fmtCurrency(totalRevenue)} change="↑ Paid invoices" changeColor="var(--green)" icon="💰" barColor="linear-gradient(90deg,var(--green),rgba(76,255,179,0.2))" />
        <StatCard label="ACTIVE PROJECTS" value={activeProjects} change="Running now" changeColor="var(--accent)" icon="📁" barColor="linear-gradient(90deg,var(--purple),rgba(155,93,229,0.2))" />
        <StatCard label="NEW QUOTES" value={newQuotes} change="Needs review" changeColor="var(--yellow)" icon="💬" barColor="linear-gradient(90deg,var(--yellow),rgba(255,215,0,0.2))" />
        <StatCard label="PENDING INVOICES" value={pendingCount} change="Awaiting payment" changeColor="var(--orange)" icon="🧾" barColor="linear-gradient(90deg,var(--orange),rgba(255,159,67,0.2))" />
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        <Card>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Revenue (Last 7 Weeks)</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 100 }}>
            {barHeights.map((h, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                <div style={{ width: '100%', height: `${h}%`, background: 'linear-gradient(180deg,rgba(199,125,255,0.8),rgba(123,45,139,0.3))', borderRadius: '6px 6px 0 0', transition: 'opacity 0.2s', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            {barLabels.map(l => <span key={l} style={{ fontSize: 10, color: 'var(--text3)' }}>{l}</span>)}
          </div>
        </Card>
        <Card>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Services Breakdown</div>
          {breakdown.map(({ label, pct, color }) => (
            <div key={label} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                <span style={{ color: 'var(--text2)' }}>{label}</span>
                <span style={{ color, fontWeight: 600 }}>{pct}%</span>
              </div>
              <div style={{ height: 6, background: 'rgba(155,93,229,0.15)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', borderRadius: 3, background: color, width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Recent quotes */}
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>Recent Quote Requests</div>
          <Btn variant="outline" size="sm" onClick={() => onNav('quotes')}>View All</Btn>
        </div>
        <Table headers={['CLIENT','SERVICE','BUDGET','STATUS','DATE']}>
          {quotes.slice(-5).reverse().map(q => (
            <Tr key={q._id || q.id}>
              <Td>
                <div style={{ fontWeight: 600, color: 'var(--text)' }}>{q.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{q.company}</div>
              </Td>
              <Td>{q.service}</Td>
              <Td>{q.budget}</Td>
              <Td><Badge color={statusColor(q.status)}>{q.status}</Badge></Td>
              <Td>{q.date}</Td>
            </Tr>
          ))}
        </Table>
      </Card>

      {/* Recent projects */}
      <div style={{ marginTop: 20 }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Active Projects</div>
            <Btn variant="outline" size="sm" onClick={() => onNav('projects')}>View All</Btn>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 12 }}>
            {projects.filter(p => p.status !== 'Completed').slice(0, 4).map(p => (
              <div key={p._id || p.id} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px' }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 12 }}>{p.client}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <div style={{ flex: 1, height: 6, background: 'rgba(155,93,229,0.15)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', borderRadius: 3, background: p.progress > 60 ? 'var(--purple)' : 'var(--orange)', width: `${p.progress}%`, transition: 'width 0.4s' }} />
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text3)', flexShrink: 0 }}>{p.progress}%</span>
                </div>
                <Badge color={statusColor(p.status)}>{p.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
