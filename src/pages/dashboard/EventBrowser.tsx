import React, { useState, useEffect } from 'react';
import api from '../../lib/axios.ts';
import { Calendar, MapPin, Send, CheckCircle2 } from 'lucide-react';

const EventBrowser: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [evs, myApps] = await Promise.all([
          api.get('/events'),
          api.get('/applications/my')
        ]);
        setEvents(evs.data);
        setAppliedIds(myApps.data.map((a: any) => a.eventId._id));
      } catch (err) {
        console.error('Fetch failed');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleApply = async (eventId: string) => {
    try {
      await api.post('/applications', { eventId });
      setAppliedIds([...appliedIds, eventId]);
    } catch (err) {
      alert('Application failed');
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-900">Upcoming Events</h1>
        <p className="text-slate-500 mt-2">Discover and register for the latest opportunities.</p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => {
          const isApplied = appliedIds.includes(event._id);
          return (
            <div key={event._id} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <Calendar size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{event.title}</h3>
                <p className="text-slate-500 mb-6 leading-relaxed line-clamp-3">{event.description}</p>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-slate-600">
                    <MapPin size={18} className="text-indigo-400" />
                    <span className="font-semibold text-sm">{event.location || 'Online'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Calendar size={18} className="text-indigo-400" />
                    <span className="font-semibold text-sm">{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <button
                disabled={isApplied}
                onClick={() => handleApply(event._id)}
                className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                  isApplied 
                    ? 'bg-emerald-50 text-emerald-600 cursor-default' 
                    : 'bg-slate-900 text-white hover:bg-indigo-600 shadow-lg shadow-slate-200'
                }`}
              >
                {isApplied ? (
                  <>
                    <CheckCircle2 size={20} />
                    <span>Already Applied</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Apply Now</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EventBrowser;
