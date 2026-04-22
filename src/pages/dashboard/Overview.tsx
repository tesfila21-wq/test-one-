import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.tsx';
import api from '../../lib/axios.ts';
import { 
  Users, 
  Calendar, 
  FileCheck, 
  TrendingUp,
  Activity,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'motion/react';

const Overview: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>({ events: 0, applications: 0, users: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // In a real app we'd have a specific stats endpoint
        const [evs, apps] = await Promise.all([
          api.get('/events'),
          user?.role === 'admin' ? api.get('/applications/all') : api.get('/applications/my')
        ]);
        setStats({
          events: evs.data.length,
          applications: apps.data.length,
          users: 0 // Would need an admin users endpoint
        });
      } catch (err) {
        console.error('Stats fetch failed');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [user]);

  const cards = [
    { title: 'Total Events', value: stats.events, icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: user?.role === 'admin' ? 'All Applications' : 'My Applications', value: stats.applications, icon: FileCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Active Members', value: '42', icon: Users, color: 'text-violet-600', bg: 'bg-violet-50' },
    { title: 'Goal Progress', value: '85%', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-main">Executive Dashboard</h1>
        </div>
        <button className="bg-primary text-white px-5 py-2.5 rounded-lg font-semibold text-[0.85rem] hover:opacity-90 transition-all shadow-sm">
          + Create New Event
        </button>
      </header>

      <div className="grid grid-cols-4 grid-rows-[repeat(3,200px)] gap-5">
        {/* Hero Event Card (Bento span 2x2) */}
        <section className="col-span-2 row-span-2 bg-gradient-to-br from-[#6366f1] to-[#4f46e5] rounded-2xl p-8 flex flex-col justify-end text-white shadow-sm border-none relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-20">
            <Calendar size={120} />
          </div>
          <div className="text-[0.75rem] uppercase tracking-wider font-bold opacity-80 mb-2">Upcoming Highlight</div>
          <h2 className="text-3xl font-bold mb-3">Global Innovators Summit 2026</h2>
          <p className="text-[0.9rem] opacity-90 leading-relaxed mb-6 max-w-md">Our flagship networking event connecting over 500 student developers with industry leaders from top technology firms.</p>
          <div className="flex gap-3">
            <span className="bg-white/20 px-3 py-1.5 rounded-md text-[0.75rem] font-medium backdrop-blur-sm">Oct 24, 2026</span>
            <span className="bg-white/20 px-3 py-1.5 rounded-md text-[0.75rem] font-medium backdrop-blur-sm">Grand Ballroom</span>
          </div>
        </section>

        {/* Total Students (Bento 1x1) */}
        <section className="bento-card flex flex-col justify-center">
          <div className="text-[0.75rem] uppercase tracking-wider font-bold text-text-muted mb-3">Total Students</div>
          <div className="text-4xl font-bold text-text-main leading-none">1,284</div>
          <div className="text-[0.75rem] text-accent-green mt-2 font-bold">↑ 12% from last month</div>
        </section>

        {/* Active Events (Bento 1x1) */}
        <section className="bento-card flex flex-col justify-center">
          <div className="text-[0.75rem] uppercase tracking-wider font-bold text-text-muted mb-3">Active Events</div>
          <div className="text-4xl font-bold text-text-main leading-none">0{stats.events}</div>
          <div className="text-[0.75rem] text-accent-green mt-2 font-bold">3 scheduled this week</div>
        </section>

        {/* Recent Applications Table (Bento span 2x1) */}
        <section className="col-span-2 bento-card">
          <div className="text-[0.75rem] uppercase tracking-wider font-bold text-text-muted mb-4">Recent Applications</div>
          <div className="table-responsive">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className="pb-2 text-[0.7rem] font-bold text-text-muted uppercase">Student Name</th>
                  <th className="pb-2 text-[0.7rem] font-bold text-text-muted uppercase">Event</th>
                  <th className="pb-2 text-[0.7rem] font-bold text-text-muted uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <tr className="text-[0.85rem]">
                  <td className="py-3">Alex Rivera</td>
                  <td className="py-3">Tech Workshop</td>
                  <td className="py-3"><span className="status-pill status-pill-approved">Approved</span></td>
                </tr>
                <tr className="text-[0.85rem]">
                  <td className="py-3">Jamie Smith</td>
                  <td className="py-3">Design Sprint</td>
                  <td className="py-3"><span className="status-pill status-pill-pending">Pending</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Latest Updates (Announcements) (Bento span 1x2) */}
        <section className="row-span-2 bento-card overflow-y-auto">
          <div className="text-[0.75rem] uppercase tracking-wider font-bold text-text-muted mb-4 sticky top-0 bg-white pb-2">Latest Updates</div>
          <div className="space-y-4">
            <div className="pb-4 border-b border-slate-50 last:border-0 last:pb-0">
              <h5 className="text-[0.85rem] font-bold mb-1">New Policy Update</h5>
              <p className="text-[0.75rem] text-text-muted leading-relaxed">Updated reimbursement guidelines for student travel for Q4 events.</p>
            </div>
            <div className="pb-4 border-b border-slate-50 last:border-0 last:pb-0">
              <h5 className="text-[0.85rem] font-bold mb-1">Server Maintenance</h5>
              <p className="text-[0.75rem] text-text-muted leading-relaxed">Member portal will be offline for 2 hours on Sunday 2AM EST.</p>
            </div>
            <div className="pb-4 border-b border-slate-50 last:border-0 last:pb-0">
              <h5 className="text-[0.85rem] font-bold mb-1">Volunteer Drive</h5>
              <p className="text-[0.75rem] text-text-muted leading-relaxed">Looking for 15 students to assist with the upcoming Career Fair.</p>
            </div>
          </div>
        </section>

        {/* Quick Tools (Bento span 1x1) */}
        <section className="bento-card">
          <div className="text-[0.75rem] uppercase tracking-wider font-bold text-text-muted mb-4">Quick Tools</div>
          <div className="flex flex-col gap-2">
            {['Export Data Report', 'Email All Members', 'Update Schedule'].map(tool => (
              <a key={tool} href="#" className="flex justify-between items-center p-2.5 bg-bg border border-border-subtle rounded-lg text-[0.8rem] font-medium hover:bg-slate-100 transition-colors">
                {tool} <span>→</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Overview;
