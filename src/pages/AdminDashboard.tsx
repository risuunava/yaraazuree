import { useState } from 'react';
import { useOwner, useProjects, useWritings } from '../hooks/useFirestore';
import { OWNER, projects as initialProjects, writings as initialWritings } from '../constants';
import type { OwnerData } from '../types';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'writings'>('profile');
  
  return (
    <div className="max-w-4xl">
      <div className="flex gap-8 border-b border-accent mb-8">
        {(['profile', 'projects', 'writings'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 font-mono text-xs uppercase tracking-widest transition-colors ${
              activeTab === tab ? 'text-ink border-b border-ink' : 'text-ink-muted hover:text-ink'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && <ProfileTab />}
      {activeTab === 'projects' && <ProjectsTab />}
      {activeTab === 'writings' && <WritingsTab />}
    </div>
  );
};

// ── Common Input Component ───────────────────────────────────────
const Input = ({ label, ...props }: any) => (
  <div className="mb-4">
    <label className="block font-mono text-xs text-ink-muted uppercase tracking-wider mb-2">{label}</label>
    <input className="w-full bg-transparent border-b border-accent focus:border-ink text-ink font-sans py-2 outline-none transition-colors" {...props} />
  </div>
);
const Textarea = ({ label, ...props }: any) => (
  <div className="mb-4">
    <label className="block font-mono text-xs text-ink-muted uppercase tracking-wider mb-2">{label}</label>
    <textarea className="w-full bg-transparent border-b border-accent focus:border-ink text-ink font-sans py-2 outline-none transition-colors resize-y min-h-[100px]" {...props} />
  </div>
);

// ── Profile Tab ──────────────────────────────────────────────────
const ProfileTab = () => {
  const { owner, loading, updateOwner } = useOwner();
  const [isMigrating, setIsMigrating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  if (loading) return <div className="text-ink-muted font-mono text-sm">Loading...</div>;

  const handleMigrate = async () => {
    setIsMigrating(true);
    await updateOwner(OWNER);
    setIsMigrating(false);
  };

  if (!owner) {
    return (
      <div className="border border-accent p-8 text-center">
        <p className="font-sans text-ink-muted mb-4">Belum ada data profil di Database.</p>
        <button onClick={handleMigrate} disabled={isMigrating} className="bg-ink text-paper font-mono text-xs uppercase px-6 py-3 hover:bg-ink-muted">
          {isMigrating ? 'Migrating...' : 'Migrate dari constants.ts'}
        </button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);
    const fd = new FormData(e.currentTarget);
    const data: Partial<OwnerData> = {
      name: fd.get('name') as string,
      email: fd.get('email') as string,
      instagram: fd.get('instagram') as string,
      shop: fd.get('shop') as string,
      role: { id: fd.get('role_id') as string, en: fd.get('role_en') as string },
      bio: { id: fd.get('bio_id') as string, en: fd.get('bio_en') as string },
    };
    await updateOwner(data);
    setIsSaving(false);
    alert('Profil berhasil diperbarui!');
  };

  return (
    <div className="space-y-6">
      <h3 className="font-serif text-2xl font-light mb-6">Profile Settings</h3>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Nama Lengkap" name="name" defaultValue={owner.name} required />
          <Input label="Email Utama" name="email" type="email" defaultValue={owner.email} required />
          <Input label="Link Instagram" name="instagram" defaultValue={owner.instagram} required />
          <Input label="Link Toko Buku" name="shop" defaultValue={owner.shop} required />
          <Input label="Peran (ID)" name="role_id" defaultValue={owner.role.id} required />
          <Input label="Role (EN)" name="role_en" defaultValue={owner.role.en} required />
        </div>
        <Textarea label="Bio (ID)" name="bio_id" defaultValue={owner.bio.id} required />
        <Textarea label="Bio (EN)" name="bio_en" defaultValue={owner.bio.en} required />
        
        <button type="submit" disabled={isSaving} className="bg-ink text-paper font-mono text-xs uppercase tracking-widest py-3 px-8 hover:bg-ink-muted transition-colors">
          {isSaving ? 'Menyimpan...' : 'Simpan Profil'}
        </button>
      </form>
    </div>
  );
};

// ── Projects Tab ─────────────────────────────────────────────────
const ProjectsTab = () => {
  const { projects, loading, addProject, updateProject, deleteProject } = useProjects();
  const [isMigrating, setIsMigrating] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [editProject, setEditProject] = useState<any>(null);

  if (loading) return <div className="text-ink-muted font-mono text-sm">Loading...</div>;

  const handleMigrate = async () => {
    setIsMigrating(true);
    for (const p of initialProjects) { const { id, ...rest } = p; await addProject({ id, ...rest }); }
    setIsMigrating(false);
  };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const techString = fd.get('technologies') as string;
    const projectData = {
      title: { id: fd.get('title_id') as string, en: fd.get('title_en') as string },
      description: { id: fd.get('desc_id') as string, en: fd.get('desc_en') as string },
      longDescription: { id: fd.get('long_id') as string, en: fd.get('long_en') as string },
      image: fd.get('image') as string,
      technologies: techString.split(',').map(t => t.trim()),
      link: fd.get('link') as string,
    };
    
    if (editProject) {
      await updateProject(editProject.firestoreId!, projectData);
      setEditProject(null);
    } else {
      await addProject({ id: Date.now(), ...projectData });
      setIsAdding(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-6">
        <h3 className="font-serif text-2xl font-light">Journey (Projects)</h3>
        <div>
          {projects.length === 0 && (
            <button onClick={handleMigrate} disabled={isMigrating} className="font-mono text-xs text-ink hover:underline mr-4">
              {isMigrating ? 'Migrating...' : 'Migrate Initial Data'}
            </button>
          )}
          <button onClick={() => { setIsAdding(!isAdding); setEditProject(null); }} className="font-mono text-xs bg-accent text-ink px-4 py-2 hover:bg-accent/80 transition-colors">
            {isAdding && !editProject ? 'Batal' : '+ Tambah Journey'}
          </button>
        </div>
      </div>

      {(isAdding || editProject) && (
        <form key={editProject?.firestoreId || 'new'} onSubmit={handleSave} className="mb-12 border border-accent p-6 bg-accent/5 relative">
          {editProject && (
             <button type="button" onClick={() => setEditProject(null)} className="absolute top-4 right-4 font-mono text-xs text-ink-muted hover:text-ink">Tutup Edit</button>
          )}
          <h4 className="font-serif text-xl mb-4">{editProject ? 'Edit Journey' : 'Tambah Journey Baru'}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Judul (ID)" name="title_id" defaultValue={editProject?.title.id} required />
            <Input label="Title (EN)" name="title_en" defaultValue={editProject?.title.en} required />
            <Input label="URL Gambar / Thumbnail" name="image" defaultValue={editProject?.image} required />
            <Input label="URL Link (Opsional)" name="link" defaultValue={editProject?.link} />
            <Input label="Kategori / Teknologi (Pisahkan dengan koma)" name="technologies" defaultValue={editProject?.technologies?.join(', ')} placeholder="Puisi, Novel, Cerpen" required />
          </div>
          <Textarea label="Deskripsi Singkat (ID)" name="desc_id" defaultValue={editProject?.description.id} required />
          <Textarea label="Short Desc (EN)" name="desc_en" defaultValue={editProject?.description.en} required />
          <Textarea label="Deskripsi Lengkap (ID)" name="long_id" defaultValue={editProject?.longDescription.id} required />
          <Textarea label="Long Desc (EN)" name="long_en" defaultValue={editProject?.longDescription.en} required />
          <button type="submit" className="bg-ink text-paper font-mono text-xs uppercase tracking-widest py-3 px-8 hover:bg-ink-muted transition-colors mt-4">
            {editProject ? 'Perbarui Journey' : 'Simpan Journey'}
          </button>
        </form>
      )}

      <div className="space-y-4">
        {projects.map(p => (
          <div key={p.firestoreId} className="border border-accent p-4 flex justify-between items-center group">
            <div className="flex items-center gap-4">
              <img src={p.image} alt="" className="w-16 h-16 object-cover bg-accent hidden md:block" />
              <div>
                <h4 className="font-serif text-lg">{p.title.id}</h4>
                <p className="font-mono text-xs text-ink-muted">{p.technologies.join(', ')}</p>
              </div>
            </div>
            <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => { setEditProject(p); setIsAdding(false); window.scrollTo({top:0, behavior:'smooth'}); }} className="font-mono text-xs text-ink-muted hover:text-ink">
                Edit
              </button>
              <button onClick={() => { if(confirm('Yakin ingin menghapus?')) deleteProject(p.firestoreId!) }} className="font-mono text-xs text-red-400 hover:text-red-500">
                Hapus
              </button>
            </div>
          </div>
        ))}
        {projects.length === 0 && <p className="text-ink-muted font-sans text-sm">Belum ada data journey.</p>}
      </div>
    </div>
  );
};

// ── Writings Tab ─────────────────────────────────────────────────
const WritingsTab = () => {
  const { writings, loading, addWriting, updateWriting, deleteWriting } = useWritings();
  const [isMigrating, setIsMigrating] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [editWriting, setEditWriting] = useState<any>(null);

  if (loading) return <div className="text-ink-muted font-mono text-sm">Loading...</div>;

  const handleMigrate = async () => {
    setIsMigrating(true);
    for (const w of initialWritings) { const { id, ...rest } = w; await addWriting({ id, ...rest }); }
    setIsMigrating(false);
  };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const writingData = {
      title: { id: fd.get('title_id') as string, en: fd.get('title_en') as string },
      excerpt: { id: fd.get('exc_id') as string, en: fd.get('exc_en') as string },
      content: { id: fd.get('content_id') as string, en: fd.get('content_en') as string },
      date: fd.get('date') as string,
      readTime: fd.get('readTime') as string,
      link: fd.get('link') as string,
    };
    
    if (editWriting) {
      await updateWriting(editWriting.firestoreId!, writingData);
      setEditWriting(null);
    } else {
      await addWriting({ id: Date.now(), ...writingData });
      setIsAdding(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-6">
        <h3 className="font-serif text-2xl font-light">Writings</h3>
        <div>
          {writings.length === 0 && (
            <button onClick={handleMigrate} disabled={isMigrating} className="font-mono text-xs text-ink hover:underline mr-4">
              {isMigrating ? 'Migrating...' : 'Migrate Initial Data'}
            </button>
          )}
          <button onClick={() => { setIsAdding(!isAdding); setEditWriting(null); }} className="font-mono text-xs bg-accent text-ink px-4 py-2 hover:bg-accent/80 transition-colors">
            {isAdding && !editWriting ? 'Batal' : '+ Tambah Tulisan'}
          </button>
        </div>
      </div>

      {(isAdding || editWriting) && (
        <form key={editWriting?.firestoreId || 'new'} onSubmit={handleSave} className="mb-12 border border-accent p-6 bg-accent/5 relative">
          {editWriting && (
             <button type="button" onClick={() => setEditWriting(null)} className="absolute top-4 right-4 font-mono text-xs text-ink-muted hover:text-ink">Tutup Edit</button>
          )}
          <h4 className="font-serif text-xl mb-4">{editWriting ? 'Edit Tulisan' : 'Tambah Tulisan Baru'}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Judul (ID)" name="title_id" defaultValue={editWriting?.title.id} required />
            <Input label="Title (EN)" name="title_en" defaultValue={editWriting?.title.en} required />
            <Input label="Tanggal (YYYY-MM-DD)" name="date" type="date" defaultValue={editWriting?.date} required />
            <Input label="Waktu Baca (misal: 4 min)" name="readTime" defaultValue={editWriting?.readTime} required />
            <Input label="URL Link (Opsional)" name="link" className="md:col-span-2" defaultValue={editWriting?.link} />
          </div>
          <Textarea label="Kutipan Singkat (ID)" name="exc_id" defaultValue={editWriting?.excerpt.id} required />
          <Textarea label="Short Excerpt (EN)" name="exc_en" defaultValue={editWriting?.excerpt.en} required />
          <Textarea label="Konten Penuh (ID)" name="content_id" defaultValue={editWriting?.content.id} required />
          <Textarea label="Full Content (EN)" name="content_en" defaultValue={editWriting?.content.en} required />
          <button type="submit" className="bg-ink text-paper font-mono text-xs uppercase tracking-widest py-3 px-8 hover:bg-ink-muted transition-colors mt-4">
            {editWriting ? 'Perbarui Tulisan' : 'Simpan Tulisan'}
          </button>
        </form>
      )}

      <div className="space-y-4">
        {writings.map(w => (
          <div key={w.firestoreId} className="border border-accent p-4 flex justify-between items-center group">
            <div>
              <h4 className="font-serif text-lg">{w.title.id}</h4>
              <p className="font-mono text-xs text-ink-muted">{w.date} • {w.readTime}</p>
            </div>
            <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => { setEditWriting(w); setIsAdding(false); window.scrollTo({top:0, behavior:'smooth'}); }} className="font-mono text-xs text-ink-muted hover:text-ink">
                Edit
              </button>
              <button onClick={() => { if(confirm('Yakin ingin menghapus?')) deleteWriting(w.firestoreId!) }} className="font-mono text-xs text-red-400 hover:text-red-500">
                Hapus
              </button>
            </div>
          </div>
        ))}
        {writings.length === 0 && <p className="text-ink-muted font-sans text-sm">Belum ada tulisan.</p>}
      </div>
    </div>
  );
};

export default AdminDashboard;
