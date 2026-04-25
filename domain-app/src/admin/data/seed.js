export const initialWorks = [
  { id: 1, title: 'BrandForge Identity', category: 'Graphic Design', desc: 'Full brand identity system for a Bangalore fintech startup.', tags: ['Branding','Logo','Guidelines'], bg: 'linear-gradient(135deg,#7b2d8b,#311b92)', featured: true, date: '2025-11-10' },
  { id: 2, title: 'NexoraWeb Platform', category: 'Web Design', desc: 'Custom web application with complex dashboard UI.', tags: ['Web','UI/UX','React'], bg: 'linear-gradient(135deg,#4527a0,#6a1b9a)', featured: true, date: '2025-12-03' },
  { id: 3, title: 'TechCast Series', category: 'Podcast', desc: '12-episode tech podcast — recorded, edited, distributed.', tags: ['Podcast','Audio'], bg: 'linear-gradient(135deg,#5e35b1,#7b2d8b)', featured: false, date: '2025-10-18' },
  { id: 4, title: 'Bloom Launch Film', category: 'Video Production', desc: 'Product launch video that garnered 2M+ organic views.', tags: ['Video','VFX'], bg: 'linear-gradient(135deg,#311b92,#4527a0)', featured: true, date: '2026-01-07' },
  { id: 5, title: 'MetaMotion Reel', category: 'Motion Graphics', desc: 'Animated brand reel for a Web3 creative agency.', tags: ['Motion','3D'], bg: 'linear-gradient(135deg,#6a1b9a,#9b5de5)', featured: false, date: '2026-02-14' },
  { id: 6, title: 'CinemaVFX Short', category: 'Visual Effects', desc: 'Award-nominated short film VFX.', tags: ['VFX','Grade'], bg: 'linear-gradient(135deg,#7c4dff,#d500f9)', featured: false, date: '2026-03-01' },
];

export const initialQuotes = [
  { id: 1, name: 'Arjun Mehta', email: 'arjun@techflow.in', phone: '+91 98765 43210', company: 'TechFlow', service: 'Web Design', budget: '₹75,000–₹2,00,000', timeline: '1 Month', desc: 'Need a full company website redesign with portfolio and blog.', status: 'New', date: '2026-04-18', hearAbout: 'Google Search' },
  { id: 2, name: 'Priya Sharma', email: 'priya@bloomorganic.com', phone: '+91 87654 32109', company: 'Bloom Organic', service: 'Motion Graphics', budget: '₹25,000–₹75,000', timeline: '2–3 Months', desc: 'Product launch animated video and social content kit.', status: 'In Review', date: '2026-04-17', hearAbout: 'Instagram' },
  { id: 3, name: 'Karan Bose', email: 'karan@nexora.io', phone: '+91 76543 21098', company: 'Nexora', service: 'Podcast', budget: '₹25,000–₹75,000', timeline: 'ASAP', desc: 'Monthly podcast production — 2 eps per month.', status: 'New', date: '2026-04-19', hearAbout: 'Referral' },
  { id: 4, name: 'Sanya Gupta', email: 'sanya@fintix.com', phone: '+91 65432 10987', company: 'Fintix', service: 'Graphic Design', budget: '₹75,000–₹2,00,000', timeline: '3–6 Months', desc: 'Full brand identity from scratch.', status: 'Quoted', date: '2026-04-10', hearAbout: 'LinkedIn' },
  { id: 5, name: 'Ravi Kumar', email: 'ravi@startup.io', phone: '+91 54321 09876', company: 'LaunchPad', service: 'Video Production', budget: '₹2,00,000–₹5,00,000', timeline: '2–3 Months', desc: 'Corporate video and social media content for product launch.', status: 'Won', date: '2026-03-28', hearAbout: 'Event' },
];

export const initialContacts = [
  { id: 1, name: 'Deepa Krishnan', email: 'deepa@brand.com', phone: '+91 99887 76655', message: 'Hi, we need a logo and brand kit for our new startup. Budget flexible. When can we connect?', date: '2026-04-20', status: 'Unread' },
  { id: 2, name: 'Mukesh Nair', email: 'mukesh@cloudsol.in', phone: '+91 88776 65544', message: 'Interested in podcast production services. We have 3 shows to produce monthly.', date: '2026-04-19', status: 'Unread' },
  { id: 3, name: 'Anika Reddy', email: 'anika@designco.in', phone: '+91 77665 54433', message: 'Can you share portfolio for motion graphics? We want to discuss a long-term retainer.', date: '2026-04-17', status: 'Read' },
  { id: 4, name: 'Vijay Sharma', email: 'vijay@techie.com', phone: '+91 66554 43322', message: 'Website redesign project — need timeline and pricing details please.', date: '2026-04-14', status: 'Read' },
];

export const initialProjects = [
  { id: 1, client: 'TechFlow Pvt. Ltd.', name: 'Website Redesign', service: 'Web Design', status: 'In Progress', progress: 65, budget: '₹1,20,000', due: '2026-05-15', pm: 'Vikram Nair', priority: 'High' },
  { id: 2, client: 'Bloom Organic', name: 'Product Launch Campaign', service: 'Motion Graphics', status: 'Review', progress: 88, budget: '₹55,000', due: '2026-04-30', pm: 'Ananya Rao', priority: 'High' },
  { id: 3, client: 'Nexora', name: 'Monthly Podcast Production', service: 'Podcast', status: 'Active', progress: 40, budget: '₹48,000', due: '2026-06-01', pm: 'Madhan Kumar', priority: 'Medium' },
  { id: 4, client: 'Fintix', name: 'Brand Identity System', service: 'Graphic Design', status: 'Planning', progress: 12, budget: '₹1,85,000', due: '2026-07-10', pm: 'Deepa Krishnan', priority: 'Low' },
  { id: 5, client: 'LaunchPad', name: 'Corporate Video', service: 'Video Production', status: 'Completed', progress: 100, budget: '₹2,80,000', due: '2026-04-01', pm: 'Ananya Rao', priority: 'Medium' },
];

export const initialInvoices = [
  { id: 'INV-001', client: 'LaunchPad', email: 'ravi@startup.io', project: 'Corporate Video', amount: 280000, tax: 18, status: 'Paid', date: '2026-03-28', due: '2026-04-10', items: [{ desc: 'Corporate Video Production', qty: 1, rate: 220000 }, { desc: 'Post-Production & VFX', qty: 1, rate: 60000 }] },
  { id: 'INV-002', client: 'TechFlow Pvt. Ltd.', email: 'arjun@techflow.in', project: 'Website Redesign', amount: 120000, tax: 18, status: 'Pending', date: '2026-04-15', due: '2026-04-30', items: [{ desc: 'UI/UX Design', qty: 1, rate: 45000 }, { desc: 'Front-end Development', qty: 1, rate: 55000 }, { desc: 'CMS Integration', qty: 1, rate: 20000 }] },
  { id: 'INV-003', client: 'Bloom Organic', email: 'priya@bloomorganic.com', project: 'Product Launch Campaign', amount: 55000, tax: 18, status: 'Pending', date: '2026-04-18', due: '2026-05-05', items: [{ desc: 'Motion Graphics Design', qty: 3, rate: 15000 }, { desc: 'Social Media Cuts', qty: 2, rate: 5000 }] },
  { id: 'INV-004', client: 'Nexora', email: 'karan@nexora.io', project: 'Monthly Podcast - April', amount: 48000, tax: 18, status: 'Draft', date: '2026-04-20', due: '2026-05-01', items: [{ desc: 'Episode Recording & Editing', qty: 2, rate: 18000 }, { desc: 'Sound Design & Mastering', qty: 2, rate: 6000 }] },
];

export const SERVICES = ['Web Design','Graphic Design','Podcast','Visual Effects','Video Production','Motion Graphics'];
export const TEAM_MEMBERS = ['Madhan Kumar','Ananya Rao','Vikram Nair','Deepa Krishnan'];
export const QUOTE_STATUSES = ['New','In Review','Quoted','Won','Lost'];
export const PROJECT_STATUSES = ['Planning','Active','In Progress','Review','Completed'];
export const PRIORITIES = ['High','Medium','Low'];
export const INVOICE_STATUSES = ['Draft','Pending','Paid'];
export const BG_GRADIENTS = [
  'linear-gradient(135deg,#7b2d8b,#311b92)',
  'linear-gradient(135deg,#4527a0,#6a1b9a)',
  'linear-gradient(135deg,#5e35b1,#7b2d8b)',
  'linear-gradient(135deg,#311b92,#4527a0)',
  'linear-gradient(135deg,#6a1b9a,#9b5de5)',
  'linear-gradient(135deg,#7c4dff,#d500f9)',
];
