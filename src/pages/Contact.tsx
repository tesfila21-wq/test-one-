import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto py-12">
      <div className="grid md:grid-cols-2 gap-12 bg-white rounded-[3rem] border border-slate-100 shadow-xl overflow-hidden">
        <div className="bg-indigo-600 p-12 text-white relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500 rounded-full -mb-32 -ml-32 opacity-20" />
          
          <h1 className="text-4xl font-extrabold mb-6 relative z-10">Get in Touch</h1>
          <p className="text-indigo-100 text-lg mb-12 relative z-10 leading-relaxed">
            Have questions about Nexus Connect? Our team is here to help you get started or solve any issues.
          </p>

          <div className="space-y-8 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center">
                <Mail size={24} />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-indigo-200">Email Us</div>
                <div className="font-bold">support@nexusconnect.org</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center">
                <Phone size={24} />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-indigo-200">Call Us</div>
                <div className="font-bold">+1 (555) 123-4567</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-indigo-200">Visit Us</div>
                <div className="font-bold">123 Innovation Drive, Tech City</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-12">
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">First Name</label>
                <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Last Name</label>
                <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Email Address</label>
              <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Subject</label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none font-medium text-slate-600">
                <option>General Inquiry</option>
                <option>Technical Support</option>
                <option>Partnership Request</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Message</label>
              <textarea className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl h-40 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="How can we help you?"></textarea>
            </div>
            <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
              <Send size={20} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
