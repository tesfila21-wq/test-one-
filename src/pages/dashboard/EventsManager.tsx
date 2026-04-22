import React, { useState, useEffect } from 'react';
import api from '../../lib/axios.ts';
import { Plus, Trash2, Edit2, Calendar, MapPin } from 'lucide-react';

const EventsManager: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', date: '', location: '' });

  const fetchEvents = async () => {
    const res = await api.get('/events');
    setEvents(res.data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/events', formData);
      setFormData({ title: '', description: '', date: '', location: '' });
      setShowForm(false);
      fetchEvents();
    } catch (err) {
      alert('Failed to create event');
    }
  };

  const deleteEvent = async (id: string) => {
    if (window.confirm('Are you sure?')) {
      await api.delete(`/events/${id}`);
      fetchEvents();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold text-slate-900">Manage Events</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2"
        >
          <Plus size={20} />
          <span>New Event</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Event Title</label>
              <input 
                type="text" required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Date</label>
              <input 
                type="datetime-local" required
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Location</label>
            <input 
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Description</label>
            <textarea 
              required
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl h-32"
            />
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 font-bold text-slate-500">Cancel</button>
            <button type="submit" className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold">Save Event</button>
          </div>
        </form>
      )}

      <div className="grid md:grid-cols-2 gap-6 font-sans">
        {events.map((event) => (
          <div key={event._id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-900">{event.title}</h3>
                <div className="flex gap-2">
                  <button onClick={() => deleteEvent(event._id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <p className="text-slate-500 text-sm line-clamp-3 mb-6">{event.description}</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                  <Calendar size={16} className="text-indigo-600" />
                  {new Date(event.date).toLocaleString()}
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                  <MapPin size={16} className="text-indigo-600" />
                  {event.location || 'Remote'}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsManager;
