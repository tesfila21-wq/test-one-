import React from 'react';
import { motion } from 'motion/react';
import { Target, Heart, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-16 py-12">
      <section className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold text-slate-900 leading-tight">Born to Win Initiative <br/><span className="text-indigo-600">Woldia University Branch</span></h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Associated with the International Club of Woldia University, we focus on student excellence and global citizenship.
        </p>
      </section>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Target size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Student Growth</h3>
          <p className="text-slate-500 text-sm leading-relaxed">Fostering academic and professional brilliance among the Woldia University student body.</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Heart size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Global Vision</h3>
          <p className="text-slate-500 text-sm leading-relaxed">Connecting our local university branch with global opportunities and international networks.</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Award size={24} />
          </div>
          <h3 className="text-lg font-bold mb-2">Leadership Hub</h3>
          <p className="text-slate-500 text-sm leading-relaxed">Developing the next generation of Ethiopian and international leaders in our campus community.</p>
        </div>
      </div>

      <section className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-lg shadow-slate-50">
        <h2 className="text-3xl font-bold mb-6">About the Organization</h2>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-4 leading-relaxed">
          <p>
            The Born to Win Initiative is a prominent student-led organization at Woldia University, Ethiopia. Operating under the umbrella of the campus International Club, we serve as a platform for students to transcend academic boundaries and cultivate essential leadership and interpersonal skills.
          </p>
          <p>
            From organizing cultural exchange programs to hosting professional development workshops, our branch at Woldia University is committed to ensuring every student has the tools and confidence to succeed in a globalized world.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
