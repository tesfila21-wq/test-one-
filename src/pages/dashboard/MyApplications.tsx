import React, { useState, useEffect } from 'react';
import api from '../../lib/axios.ts';
import { FileText, Clock, CheckCircle, XCircle } from 'lucide-react';

const MyApplications: React.FC = () => {
  const [apps, setApps] = useState<any[]>([]);

  useEffect(() => {
    const fetchApps = async () => {
      const res = await api.get('/applications/my');
      setApps(res.data);
    };
    fetchApps();
  }, []);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-amber-100 text-amber-700 border-amber-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle size={16} />;
      case 'rejected': return <XCircle size={16} />;
      default: return <Clock size={16} />;
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-900">Application History</h1>
        <p className="text-slate-500 mt-2">Track the status of your event registrations.</p>
      </header>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-widest">
                <th className="px-8 py-6">Event Details</th>
                <th className="px-8 py-6">Date Applied</th>
                <th className="px-8 py-6">Status</th>
                <th className="px-8 py-6">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {apps.map((app) => (
                <tr key={app._id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-8 py-6 text-slate-700 font-bold">{app.eventId.title}</td>
                  <td className="px-8 py-6 text-slate-500 font-medium">
                    {new Date(app.applicationDate).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-6">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(app.status)}`}>
                      {getStatusIcon(app.status)}
                      {app.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <button className="text-indigo-600 font-bold text-sm hover:underline">View Details</button>
                  </td>
                </tr>
              ))}
              {apps.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center text-slate-400 font-medium">
                    You haven't applied for any events yet. <span className="text-indigo-600 cursor-pointer">Browse events</span> to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyApplications;
