import React, { useState, useEffect } from 'react';
import api from '../../lib/axios.ts';
import { Plus, Bell, Trash2, ShieldAlert } from 'lucide-react';

const AnnouncementManager: React.FC = () => {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', importance: 'medium' });

  const fetchAnnouncements = async () => {
    const res = await api.get('/announcements');
    setAnnouncements(res.data);
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/announcements', formData);
      setFormData({ title: '', content: '', importance: 'medium' });
      setShowForm(false);
      fetchAnnouncements();
    } catch (err) {
      alert('Failed to post announcement');
    }
  };

  const deleteAnnouncement = async (id: string) => {
    if (window.confirm('Delete this announcement?')) {
      await api.delete(`/announcements/${id}`);
      fetchAnnouncements();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold text-slate-900">Announcements</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all"
        >
          <Plus size={20} />
          <span>New Post</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Title</label>
              <input 
                type="text" required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Priority</label>
              <select 
                value={formData.importance}
                onChange={(e) => setFormData({...formData, importance: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl appearance-none font-semibold text-slate-600 focus:ring-2 focus:ring-indigo-500"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Content</label>
            <textarea 
              required
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl h-32 focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none"
              placeholder="What do you want to tell the community?"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 font-bold text-slate-500 hover:text-slate-900">Discard</button>
            <button type="submit" className="px-10 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">Post Announcement</button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {announcements.map((ann) => (
          <div key={ann._id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-start justify-between group">
            <div className="flex items-start gap-4">
              <div className={`mt-1 p-3 rounded-2xl ${
                ann.importance === 'high' ? 'bg-red-50 text-red-500' : 
                ann.importance === 'medium' ? 'bg-amber-50 text-amber-500' : 
                'bg-blue-50 text-blue-500'
              }`}>
                <Bell size={20} />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-lg font-bold text-slate-900">{ann.title}</h3>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                    ann.importance === 'high' ? 'bg-red-500 text-white' : 
                    ann.importance === 'medium' ? 'bg-amber-500 text-white' : 
                    'bg-slate-500 text-white'
                  }`}>
                    {ann.importance}
                  </span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">{ann.content}</p>
                <span className="text-xs text-slate-400 mt-3 block font-bold uppercase tracking-widest leading-none">
                  Posted {new Date(ann.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            <button 
              onClick={() => deleteAnnouncement(ann._id)}
              className="p-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {announcements.length === 0 && !showForm && (
          <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[2.5rem]">
            <ShieldAlert className="mx-auto text-slate-200 mb-4" size={48} />
            <p className="text-slate-400 font-bold">No announcements posted yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnnouncementManager;
