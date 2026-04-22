import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Bell, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../lib/axios.ts';

const Home: React.FC = () => {
  const [announcements, setAnnouncements] = useState<any[]>([]);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await api.get('/announcements');
        setAnnouncements(res.data.slice(0, 3));
      } catch (err) {
        console.error('Error fetching announcements');
      }
    };
    fetchAnnouncements();
  }, []);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-4 text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full text-sm font-semibold tracking-wide uppercase">
              International Club • Woldia University Branch
            </span>
            <h1 className="text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Leading the Way for <span className="text-indigo-600">Future Global Leaders</span>
            </h1>
            <p className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              The Born to Win Initiative at Woldia University is dedicated to empowering students through leadership, networking, and international cultural exchange.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <Link to="/register" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center gap-2 group">
              Get Started for Free
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/about" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
              Learn More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
          <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
            <Calendar size={24} />
          </div>
          <h3 className="text-xl font-bold mb-3">Event Coordination</h3>
          <p className="text-slate-600 leading-relaxed">Seamlessly schedule events, manage RSVPs, and keep your community engaged with real-time updates.</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
            <ShieldCheck size={24} />
          </div>
          <h3 className="text-xl font-bold mb-3">Verified Applications</h3>
          <p className="text-slate-600 leading-relaxed">Robust application tracking system with role-based reviews to ensure only the best talent enters your programs.</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
          <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-6 group-hover:scale-110 transition-transform">
            <Bell size={24} />
          </div>
          <h3 className="text-xl font-bold mb-3">Smart Broadcasts</h3>
          <p className="text-slate-600 leading-relaxed">Push critical announcements and updates instantly to your entire organization through a unified dashboard.</p>
        </div>
      </section>

      {/* Recent Announcements */}
      <section className="bg-slate-900 rounded-[3rem] p-12 text-white">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-2">Latest Updates</h2>
            <p className="text-slate-400">Stay informed with the newest announcements from our team.</p>
          </div>
          <Zap className="text-indigo-400" size={40} />
        </div>

        <div className="grid gap-6">
          {announcements.length > 0 ? (
            announcements.map((ann, i) => (
              <motion.div 
                key={ann._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mb-2 ${
                      ann.importance === 'high' ? 'bg-red-500/20 text-red-400' : 'bg-indigo-500/20 text-indigo-400'
                    }`}>
                      {ann.importance} priority
                    </span>
                    <h4 className="text-xl font-bold">{ann.title}</h4>
                    <p className="text-slate-400 mt-2 line-clamp-2">{ann.content}</p>
                  </div>
                  <span className="text-slate-500 text-sm">{new Date(ann.createdAt).toLocaleDateString()}</span>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 text-slate-500">No announcements yet. Check back soon!</div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
