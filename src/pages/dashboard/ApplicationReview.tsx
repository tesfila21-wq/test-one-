import React, { useState, useEffect } from 'react';
import api from '../../lib/axios.ts';
import { User, Calendar, Check, X, FileText } from 'lucide-react';

const ApplicationReview: React.FC = () => {
  const [apps, setApps] = useState<any[]>([]);

  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    const res = await api.get('/applications/all');
    setApps(res.data);
  };

  const updateStatus = async (id: string, status: string) => {
    await api.patch(`/applications/${id}/status`, { status });
    fetchApps();
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-900">Application Review</h1>
        <p className="text-slate-500 mt-2">Approve or reject participant applications.</p>
      </header>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-widest">
                <th className="px-8 py-6 uppercase tracking-wider">Student</th>
                <th className="px-8 py-6 uppercase tracking-wider">Event</th>
                <th className="px-8 py-6 uppercase tracking-wider">Date</th>
                <th className="px-8 py-6 uppercase tracking-wider">Current Status</th>
                <th className="px-8 py-6 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {apps.map((app) => (
                <tr key={app._id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs uppercase">
                        {app.userId.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">{app.userId.name}</div>
                        <div className="text-xs text-slate-400">{app.userId.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="text-sm font-semibold text-slate-700">{app.eventId.title}</div>
                  </td>
                  <td className="px-8 py-6 text-sm text-slate-500 font-medium">
                    {new Date(app.applicationDate).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${
                      app.status === 'approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                      app.status === 'rejected' ? 'bg-red-50 text-red-600 border-red-100' : 
                      'bg-amber-50 text-amber-600 border-amber-100'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        disabled={app.status === 'approved'}
                        onClick={() => updateStatus(app._id, 'approved')}
                        className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-emerald-50 disabled:hover:text-emerald-600"
                        title="Approve"
                      >
                        <Check size={18} />
                      </button>
                      <button 
                        disabled={app.status === 'rejected'}
                        onClick={() => updateStatus(app._id, 'rejected')}
                        className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-red-50 disabled:hover:text-red-600"
                        title="Reject"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ApplicationReview;
