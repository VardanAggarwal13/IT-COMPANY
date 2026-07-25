'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { LayoutDashboard, FolderOpen, MessageSquare, Star, BookOpen, Wrench, LogOut, Plus, Trash2, Edit2, Check, X, Mail, Users, ShieldCheck, Eye, EyeOff, Menu } from 'lucide-react';
import Card from '@/components/ui/Card';

const inputClass = "w-full px-3 py-2.5 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-colors text-sm";

function useApi(endpoint, token) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!token || !endpoint) return;
    setLoading(true);
    try {
      const res = await fetch(endpoint, { headers: { Authorization: `Bearer ${token}` } });
      const json = await res.json();
      setData(json.data || json.contacts || json.posts || json.services || json.projects || json.testimonials || []);
    } catch {}
    setLoading(false);
  }, [endpoint, token]);

  useEffect(() => { refresh(); }, [refresh]);
  return { data, loading, refresh };
}

async function apiCall(url, method, body, token) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  return res.json();
}

const tabs = [
  { id: 'overview',     label: 'Overview',     icon: <LayoutDashboard size={16} /> },
  { id: 'projects',     label: 'Projects',     icon: <FolderOpen size={16} /> },
  { id: 'services',     label: 'Services',     icon: <Wrench size={16} /> },
  { id: 'team',         label: 'Team',         icon: <Users size={16} /> },
  { id: 'testimonials', label: 'Testimonials', icon: <Star size={16} /> },
  { id: 'blog',         label: 'Blog',         icon: <BookOpen size={16} /> },
  { id: 'messages',     label: 'Messages',     icon: <MessageSquare size={16} /> },
  { id: 'admins',       label: 'Admins',       icon: <ShieldCheck size={16} /> },
];

const statusColors = {
  unread: 'bg-primary/10 text-primary border-primary/20',
  read: 'bg-muted text-muted-foreground border-border',
  replied: 'bg-green-500/10 text-green-400 border-green-500/20',
  archived: 'bg-muted text-muted-foreground border-border',
};

export default function AdminDashboard() {
  const router = useRouter();
  const [token, setToken] = useState('');
  const [admin, setAdmin] = useState({});
  const [activeTab, setActiveTab] = useState('overview');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem('token');
    const a = localStorage.getItem('admin');
    if (!t) { router.push('/admin/login'); return; }
    setToken(t);
    try { setAdmin(a && a !== 'undefined' ? JSON.parse(a) : {}); } catch { setAdmin({}); }
  }, [router]);

  const { data: projects,     refresh: refreshProjects     } = useApi('/api/projects',     token);
  const { data: services,     refresh: refreshServices     } = useApi('/api/services',     token);
  const { data: team,         refresh: refreshTeam         } = useApi('/api/team',         token);
  const { data: testimonials, refresh: refreshTestimonials } = useApi('/api/testimonials', token);
  const { data: posts,        refresh: refreshPosts        } = useApi('/api/blog',         token);
  const { data: messages,     refresh: refreshMessages     } = useApi('/api/contact',      token);
  const { data: admins,       refresh: refreshAdmins       } = useApi('/api/admins',       token);

  const logout = () => { localStorage.clear(); router.push('/admin/login'); };

  const openCreate = (defaults = {}) => { setEditItem(null); setForm(defaults); setShowForm(true); };
  const openEdit = (item) => { setEditItem(item); setForm({ ...item }); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditItem(null); setForm({}); };
  const handleFormChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = async (endpoint, refresh) => {
    const method = editItem ? 'PUT' : 'POST';
    const url = editItem ? `${endpoint}/${editItem._id}` : endpoint;
    await apiCall(url, method, form, token);
    refresh();
    closeForm();
  };

  const handleDelete = async (endpoint, id, refresh) => {
    if (!confirm('Delete this item?')) return;
    await apiCall(`${endpoint}/${id}`, 'DELETE', null, token);
    refresh();
  };

  const updateMessageStatus = async (id, status) => {
    await apiCall(`/api/contact/${id}`, 'PUT', { status }, token);
    refreshMessages();
  };

  if (!token) return null;

  const overviewStats = [
    { label: 'Projects', value: projects.length, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Services', value: services.length, color: 'text-cyan', bg: 'bg-cyan/10' },
    { label: 'Testimonials', value: testimonials.length, color: 'text-gold', bg: 'bg-gold/10' },
    { label: 'Unread Messages', value: messages.filter(m => m.status === 'unread').length, color: 'text-red-400', bg: 'bg-red-400/10' },
  ];

  const activeTabLabel = tabs.find(t => t.id === activeTab)?.label || '';

  const SidebarContent = () => (
    <>
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg overflow-hidden bg-white shadow-md shadow-primary/20 flex-shrink-0">
            <Image src="/images/logo.webp" alt="Smartvings" width={32} height={32} className="w-full h-full object-cover" />
          </div>
          <span className="font-bold text-foreground">Smart<span className="text-gradient">vings</span></span>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all duration-150 ${
              activeTab === tab.id
                ? 'bg-gradient-primary text-white font-semibold shadow-md shadow-primary/20'
                : 'text-body hover:bg-muted hover:text-foreground'
            }`}>
            {tab.icon}{tab.label}
          </button>
        ))}
      </nav>
      <div className="p-3 border-t border-border">
        <div className="flex items-center gap-3 mb-3 px-2 py-2 rounded-xl bg-muted/50">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-sm flex-shrink-0">
            {admin.name?.[0] || 'A'}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-foreground truncate">{admin.name}</p>
            <p className="text-xs text-muted-foreground">Administrator</p>
          </div>
        </div>
        <button onClick={logout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors text-sm">
          <LogOut size={15} /> Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-background">

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar — drawer on mobile, fixed on lg+ */}
      <aside className={`fixed top-0 left-0 h-full w-64 z-40 border-r border-border flex flex-col bg-card transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:w-60 lg:flex-shrink-0 lg:z-auto`}>
        <SidebarContent />
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-20">
          <button onClick={() => setSidebarOpen(true)}
            className="p-2 text-body hover:text-foreground hover:bg-muted rounded-xl transition-colors">
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg overflow-hidden bg-white shadow-sm flex-shrink-0">
              <Image src="/images/logo.webp" alt="Smartvings" width={28} height={28} className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-sm text-foreground">Smart<span className="text-gradient">vings</span></span>
          </div>
          <div className="w-9" /> {/* spacer to balance hamburger */}
        </header>

      {/* Main */}
      <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
        {/* Overview */}
        {activeTab === 'overview' && (
          <div>
            <div className="mb-6">
              <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">Welcome back, {admin.name?.split(' ')[0] || 'Admin'}!</h1>
              <p className="text-body text-sm">Here&apos;s what&apos;s happening across your site.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
              {overviewStats.map(s => (
                <Card key={s.label} className="p-5 hover:border-primary/30 transition-colors">
                  <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                    <span className={`text-lg font-bold ${s.color}`}>{s.value}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </Card>
              ))}
            </div>
            <Card className="p-6">
              <h2 className="font-semibold text-foreground mb-5">Recent Messages</h2>
              {messages.length === 0
                ? <p className="text-muted-foreground text-sm">No messages yet.</p>
                : messages.slice(0, 5).map(m => (
                  <div key={m._id} className="flex items-start gap-4 py-3.5 border-b border-border last:border-0">
                    <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center text-primary text-xs font-bold flex-shrink-0">
                      {m.name?.[0] || '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">{m.name}
                        <span className="text-muted-foreground font-normal"> — {m.subject || m.message?.slice(0, 40)}</span>
                      </p>
                      <p className="text-xs text-body truncate">{m.email}</p>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full border flex-shrink-0 ${statusColors[m.status] || statusColors.read}`}>
                      {m.status}
                    </span>
                  </div>
                ))}
            </Card>
          </div>
        )}

        {/* Projects */}
        {activeTab === 'projects' && (
          <CrudTab
            title="Projects" data={projects}
            onAdd={() => openCreate({ title: '', description: '', techStack: '', liveLink: '', githubLink: '', imageLink: '', category: 'Web App', year: new Date().getFullYear().toString() })}
            onEdit={openEdit}
            onDelete={id => handleDelete('/api/projects', id, refreshProjects)}
            renderItem={p => (
              <>
                <p className="font-semibold text-foreground">{p.title}</p>
                <p className="text-sm text-body">{p.category} · {p.year}</p>
              </>
            )}
          />
        )}

        {/* Services */}
        {activeTab === 'services' && (
          <CrudTab
            title="Services" data={services}
            onAdd={() => openCreate({ title: '', description: '', icon: 'Code2', color: 'primary', imageUrl: '', features: '', technologies: '', featured: true, order: '0' })}
            onEdit={openEdit}
            onDelete={id => handleDelete('/api/services', id, refreshServices)}
            renderItem={s => (
              <>
                <p className="font-semibold text-foreground">{s.title}</p>
                <p className="text-sm text-body truncate">{s.description}</p>
              </>
            )}
          />
        )}

        {/* Team */}
        {activeTab === 'team' && (
          <CrudTab
            title="Team Members" data={team}
            onAdd={() => openCreate({ name: '', role: '', bio: '', initial: '', color: 'from-primary to-accent', skills: '', linkedin: '#', order: '0' })}
            onEdit={openEdit}
            onDelete={id => handleDelete('/api/team', id, refreshTeam)}
            renderItem={m => (
              <>
                <p className="font-semibold text-foreground">{m.name}</p>
                <p className="text-sm text-body">{m.role}</p>
              </>
            )}
          />
        )}

        {/* Testimonials */}
        {activeTab === 'testimonials' && (
          <CrudTab
            title="Testimonials" data={testimonials}
            onAdd={() => openCreate({ name: '', designation: '', company: '', message: '', rating: '5', featured: true, order: '0' })}
            onEdit={openEdit}
            onDelete={id => handleDelete('/api/testimonials', id, refreshTestimonials)}
            renderItem={t => (
              <>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-body">{t.designation}{t.company ? `, ${t.company}` : ''} · ★ {t.rating}</p>
              </>
            )}
          />
        )}

        {/* Blog */}
        {activeTab === 'blog' && (
          <CrudTab
            title="Blog Posts" data={posts}
            onAdd={() => openCreate({ title: '', excerpt: '', content: '', category: 'Engineering', tags: '', author: admin.name || '', published: false, readTime: '5' })}
            onEdit={openEdit}
            onDelete={id => handleDelete('/api/blog', id, refreshPosts)}
            renderItem={p => (
              <>
                <p className="font-semibold text-foreground">{p.title}</p>
                <p className="text-sm text-body">{p.category} · {p.published ? '✅ Published' : '📝 Draft'}</p>
              </>
            )}
          />
        )}

        {/* Admins */}
        {activeTab === 'admins' && (
          <AdminsTab
            admins={admins}
            token={token}
            currentAdminId={admin.id}
            onRefresh={refreshAdmins}
          />
        )}

        {/* Messages */}
        {activeTab === 'messages' && (
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">Messages ({messages.length})</h2>
            <div className="space-y-3">
              {messages.map(m => (
                <Card key={m._id} className="p-4 sm:p-5 hover:border-primary/30 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                        <span className="font-semibold text-foreground">{m.name}</span>
                        <span className="text-body text-sm">{m.email}</span>
                        {m.phone && <span className="text-muted-foreground text-sm">{m.phone}</span>}
                        <span className={`text-xs px-2.5 py-0.5 rounded-full border ${statusColors[m.status] || statusColors.read}`}>{m.status}</span>
                      </div>
                      {m.subject && <p className="font-medium text-sm text-foreground mb-1">{m.subject}</p>}
                      <p className="text-sm text-body leading-relaxed">{m.message}</p>
                      {(m.service || m.budget) && (
                        <div className="flex gap-3 mt-2">
                          {m.service && <span className="text-xs px-2 py-0.5 bg-muted border border-border rounded-lg text-muted-foreground">{m.service}</span>}
                          {m.budget && <span className="text-xs px-2 py-0.5 bg-muted border border-border rounded-lg text-muted-foreground">{m.budget}</span>}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 flex-shrink-0 flex-wrap sm:flex-nowrap">
                      {m.status === 'unread' && (
                        <button onClick={() => updateMessageStatus(m._id, 'read')}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-lg text-xs hover:bg-primary/20 transition-colors">
                          <Check size={12} /> Mark Read
                        </button>
                      )}
                      {m.status !== 'replied' && (
                        <button onClick={() => updateMessageStatus(m._id, 'replied')}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-lg text-xs hover:bg-green-500/20 transition-colors">
                          <Check size={12} /> Replied
                        </button>
                      )}
                      <a href={`mailto:${m.email}?subject=Re: ${m.subject || 'Your enquiry'}`}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-muted border border-border rounded-lg text-xs text-body hover:text-foreground hover:border-primary/30 transition-colors">
                        <Mail size={12} /> Reply
                      </a>
                      <button onClick={() => handleDelete('/api/contact', m._id, refreshMessages)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-xs hover:bg-red-500/20 transition-colors">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
              {messages.length === 0 && <p className="text-body text-sm">No messages yet.</p>}
            </div>
          </div>
        )}
      </main>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-foreground">{editItem ? 'Edit' : 'Create'} Item</h3>
              <button onClick={closeForm} className="text-muted-foreground hover:text-foreground transition-colors"><X size={20} /></button>
            </div>
            <DynamicForm
              form={form}
              onChange={handleFormChange}
              tab={activeTab}
              onSave={() => {
                const map = {
                  projects:     ['/api/projects',     refreshProjects],
                  services:     ['/api/services',     refreshServices],
                  team:         ['/api/team',         refreshTeam],
                  testimonials: ['/api/testimonials', refreshTestimonials],
                  blog:         ['/api/blog',         refreshPosts],
                };
                const [endpoint, refresh] = map[activeTab] || [];
                if (endpoint) handleSave(endpoint, refresh);
              }}
              onCancel={closeForm}
            />
          </Card>
        </div>
      )}
    </div>
  );
}

function CrudTab({ title, data, onAdd, onEdit, onDelete, renderItem }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">{title} <span className="text-muted-foreground font-normal text-base">({data.length})</span></h2>
        <button onClick={onAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-200">
          <Plus size={16} /> Add New
        </button>
      </div>
      <div className="space-y-3">
        {data.map(item => (
          <Card key={item._id} className="p-4 flex items-center justify-between gap-4 hover:border-primary/30 transition-colors">
            <div className="flex-1 min-w-0">{renderItem(item)}</div>
            <div className="flex gap-1.5 flex-shrink-0">
              <button onClick={() => onEdit(item)}
                className="p-2.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl transition-colors">
                <Edit2 size={15} />
              </button>
              <button onClick={() => onDelete(item._id)}
                className="p-2.5 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors">
                <Trash2 size={15} />
              </button>
            </div>
          </Card>
        ))}
        {data.length === 0 && (
          <div className="text-center py-12 border border-dashed border-border rounded-2xl">
            <p className="text-muted-foreground text-sm">No {title.toLowerCase()} yet. Add your first one.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function DynamicForm({ form, onChange, tab, onSave, onCancel }) {
  const fieldSets = {
    projects: [
      { name: 'title', label: 'Title', required: true },
      { name: 'description', label: 'Description', multiline: true },
      { name: 'imageLink', label: 'Image URL' },
      { name: 'liveLink', label: 'Live Link' },
      { name: 'githubLink', label: 'GitHub Link' },
      { name: 'techStack', label: 'Tech Stack (comma-separated)' },
      { name: 'category', label: 'Category' },
      { name: 'year', label: 'Year' },
    ],
    services: [
      { name: 'title',       label: 'Title', required: true },
      { name: 'description', label: 'Description', multiline: true },
      { name: 'icon',        label: 'Icon name (e.g. Code2, Rocket, Cloud)' },
      { name: 'color',       label: 'Color (primary / cyan / orange / purple / pink / yellow / green / red / indigo / rose / violet / amber)' },
      { name: 'imageUrl',    label: 'Image URL (e.g. /images/services/software-dev.jpg)' },
      { name: 'order',       label: 'Display Order (1, 2, 3…)' },
      { name: 'features',    label: 'Features (comma-separated)' },
      { name: 'technologies',label: 'Technologies (comma-separated)' },
    ],
    team: [
      { name: 'name',     label: 'Full Name', required: true },
      { name: 'role',     label: 'Role / Title', required: true },
      { name: 'bio',      label: 'Bio', multiline: true },
      { name: 'initial',  label: 'Avatar Initial (e.g. A)' },
      { name: 'color',    label: 'Avatar Gradient (e.g. from-primary to-accent)' },
      { name: 'skills',   label: 'Skills (comma-separated)' },
      { name: 'linkedin', label: 'LinkedIn URL' },
      { name: 'order',    label: 'Display Order (1, 2, 3…)' },
    ],
    testimonials: [
      { name: 'name', label: 'Name', required: true },
      { name: 'designation', label: 'Designation' },
      { name: 'company', label: 'Company' },
      { name: 'message', label: 'Message', multiline: true, required: true },
      { name: 'rating', label: 'Rating (1–5)' },
      { name: 'order', label: 'Display Order' },
    ],
    blog: [
      { name: 'title', label: 'Title', required: true },
      { name: 'excerpt', label: 'Excerpt', multiline: true },
      { name: 'content', label: 'Content (HTML)', multiline: true, rows: 8 },
      { name: 'category', label: 'Category' },
      { name: 'tags', label: 'Tags (comma-separated)' },
      { name: 'author', label: 'Author' },
      { name: 'readTime', label: 'Read Time (minutes)' },
      { name: 'coverImage', label: 'Cover Image URL' },
    ],
  };

  const fields = fieldSets[tab] || [];

  return (
    <div className="space-y-4">
      {fields.map(f => (
        <div key={f.name}>
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
            {f.label}{f.required && ' *'}
          </label>
          {f.multiline ? (
            <textarea name={f.name} value={form[f.name] || ''} onChange={onChange} rows={f.rows || 3}
              className={`${inputClass} resize-none`} />
          ) : (
            <input type="text" name={f.name} value={form[f.name] || ''} onChange={onChange} className={inputClass} />
          )}
        </div>
      ))}
      {(tab === 'testimonials' || tab === 'blog' || tab === 'projects') && (
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" id="featured" name="featured" checked={!!form.featured}
            onChange={e => onChange({ target: { name: 'featured', value: e.target.checked } })}
            className="w-4 h-4 rounded border-border accent-primary" />
          <span className="text-sm text-foreground">{tab === 'blog' ? 'Published' : 'Featured'}</span>
        </label>
      )}
      <div className="flex gap-3 pt-2">
        <button onClick={onSave}
          className="flex-1 py-2.5 bg-gradient-primary text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/20 transition-all duration-200">
          <Check size={15} /> Save
        </button>
        <button onClick={onCancel}
          className="flex-1 py-2.5 bg-muted border border-border text-foreground font-medium rounded-xl flex items-center justify-center gap-2 hover:border-primary/30 transition-colors">
          <X size={15} /> Cancel
        </button>
      </div>
    </div>
  );
}

function AdminsTab({ admins, token, currentAdminId, onRefresh }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ name: '', email: '', password: '' });
  const [showPw, setShowPw]     = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleCreate = async () => {
    if (!form.name || !form.email || !form.password) { setError('All fields are required.'); return; }
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/admins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.message || 'Failed to create admin.'); setLoading(false); return; }
      onRefresh();
      setShowForm(false);
      setForm({ name: '', email: '', password: '' });
    } catch { setError('Network error.'); }
    setLoading(false);
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Remove admin "${name}"? They will no longer be able to log in.`)) return;
    await fetch(`/api/admins/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    onRefresh();
  };

  const inputCls = "w-full px-3 py-2.5 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-colors text-sm";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">
          Admins <span className="text-muted-foreground font-normal text-base">({admins.length})</span>
        </h2>
        <button onClick={() => { setShowForm(true); setError(''); }}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-200">
          <Plus size={16} /> Add Admin
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <Card className="p-6 mb-6 border-primary/30">
          <h3 className="font-semibold text-foreground mb-4">Create New Admin</h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Full Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Their full name" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Email *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="their@email.com" className={inputCls} />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Password *</label>
            <div className="relative">
              <input name="password" type={showPw ? 'text' : 'password'} value={form.password} onChange={handleChange}
                placeholder="Min 6 characters" className={`${inputCls} pr-11`} />
              <button type="button" onClick={() => setShowPw(p => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          {error && <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 mb-4">{error}</p>}
          <div className="flex gap-3">
            <button onClick={handleCreate} disabled={loading}
              className="flex-1 py-2.5 bg-gradient-primary text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/20 transition-all duration-200 disabled:opacity-60">
              {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check size={15} />}
              {loading ? 'Creating…' : 'Create Admin'}
            </button>
            <button onClick={() => { setShowForm(false); setError(''); setForm({ name: '', email: '', password: '' }); }}
              className="flex-1 py-2.5 bg-muted border border-border text-foreground font-medium rounded-xl flex items-center justify-center gap-2 hover:border-primary/30 transition-colors">
              <X size={15} /> Cancel
            </button>
          </div>
        </Card>
      )}

      {/* Admin list */}
      <div className="space-y-3">
        {admins.map(a => (
          <Card key={a._id} className="p-4 flex items-center justify-between gap-4 hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-md shadow-primary/20">
                {a.name?.[0]?.toUpperCase() || 'A'}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-foreground flex items-center gap-2">
                  {a.name}
                  {a._id === currentAdminId && (
                    <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded-full">You</span>
                  )}
                </p>
                <p className="text-sm text-body truncate">{a.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-xs text-muted-foreground hidden sm:block">
                {new Date(a.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
              {a._id !== currentAdminId && (
                <button onClick={() => handleDelete(a._id, a.name)}
                  className="p-2.5 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                  title="Remove admin">
                  <Trash2 size={15} />
                </button>
              )}
              {a._id === currentAdminId && (
                <div className="p-2.5 text-muted-foreground/30 cursor-not-allowed" title="Cannot remove yourself">
                  <Trash2 size={15} />
                </div>
              )}
            </div>
          </Card>
        ))}
        {admins.length === 0 && (
          <div className="text-center py-12 border border-dashed border-border rounded-2xl">
            <p className="text-muted-foreground text-sm">No admins yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
