import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Atom, FlaskConical, Calculator, BookOpen, BrainCircuit, Clock, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

// --- 1. STYLE MAPPING (Fixes the "Greyed Out" issue) ---
// We explicitly define the colors here so Tailwind guarantees they exist.
const SUBJECT_STYLES = {
  'Physics': {
    icon: Atom,
    gradient: "bg-gradient-to-br from-blue-500 to-blue-600",
    desc: "Master derivations and concepts visually."
  },
  'Chemistry': {
    icon: FlaskConical,
    gradient: "bg-gradient-to-br from-purple-500 to-purple-600",
    desc: "Reactions and formulas at your fingertips."
  },
  'Mathematics': {
    icon: Calculator,
    gradient: "bg-gradient-to-br from-orange-500 to-red-500",
    desc: "Solve complex calculus with simple steps."
  }
};

const LandingPage = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await api.get('/content/subjects');
        setSubjects(res.data);
      } catch (error) {
        console.error("Failed to fetch subjects", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSubjects();
  }, []);

  const floatAnimation = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
      transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
    }
  };

  return (
    <div className="w-full flex flex-col items-center relative z-10">
      
      {/* Background Ambience */}
      <motion.div variants={floatAnimation} animate="animate" className="absolute top-10 left-[10%] w-24 h-24 bg-blue-400/20 rounded-full blur-xl -z-10" />
      <motion.div variants={floatAnimation} animate="animate" transition={{ delay: 1 }} className="absolute top-40 right-[15%] w-32 h-32 bg-purple-400/20 rounded-full blur-xl -z-10" />
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-white/50 to-transparent -z-20 pointer-events-none" />

      {/* --- HERO SECTION --- */}
      <div className="text-center mt-16 md:mt-24 max-w-5xl px-4 mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-blue-100 shadow-sm mb-8"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-sm font-semibold text-ios-gray tracking-wide uppercase">New Session 2026-27</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-bold tracking-tighter text-ios-dark mb-6 leading-[1.1]"
        >
          Memorise entire chapters <br />
          in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500">minutes.</span>
        </motion.h1>

      
      </div>

      {/* --- FEATURE GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl px-4 mb-24">
        <FeatureBox icon={<BrainCircuit size={28} className="text-pink-500" />} title="100% Memorisable" desc="Our 'Neural-Link' teaching method ensures you remember concepts forever." />
        <FeatureBox icon={<BookOpen size={28} className="text-blue-500" />} title="Last Day Notes" desc="Panic mode? Our ultra-condensed 'Cheat Sheet' PDFs cover the syllabus in 4 pages." />
        <FeatureBox icon={<Clock size={28} className="text-green-500" />} title="10 Min Prep Time" desc="Don't waste time planning. Open the app, click a chapter, and finish it immediately." />
      </div>

      {/* --- SUBJECTS SECTION --- */}
      <div className="w-full max-w-6xl px-4 pb-20">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-[1px] bg-gray-200 flex-grow"></div>
          <span className="text-ios-gray font-medium uppercase tracking-widest text-sm">Select Your Battlefield</span>
          <div className="h-[1px] bg-gray-200 flex-grow"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loading ? (
             <div className="col-span-3 flex justify-center py-10"><Loader2 className="animate-spin text-gray-400" /></div>
          ) : subjects.length > 0 ? (
            subjects.map((sub, index) => {
              // Use the map to get safe styles
              const style = SUBJECT_STYLES[sub.title] || SUBJECT_STYLES['Physics'];
              const Icon = style.icon;

              return (
                <Link to={`/subject/${sub.id}`} key={sub.id} className="block h-full">
                  <motion.div 
                    whileHover={{ y: -5 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative overflow-hidden p-8 rounded-3xl ${style.gradient} text-white shadow-xl shadow-gray-200 cursor-pointer group h-full`}
                  >
                    <div className="relative z-10">
                      <div className="bg-white/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                        <Icon size={32} className="text-white" />
                      </div>
                      <h3 className="text-3xl font-bold mb-2">{sub.title}</h3>
                      <p className="text-white/80 font-medium">{style.desc}</p>
                    </div>
                    {/* Decorative Circle */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                  </motion.div>
                </Link>
              );
            })
          ) : (
            <p className="col-span-3 text-center text-gray-400">No subjects found.</p>
          )}
        </div>
      </div>

    </div>
  );
};

const FeatureBox = ({ icon, title, desc }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-ios-dark mb-2">{title}</h3>
    <p className="text-ios-gray text-sm leading-relaxed">{desc}</p>
  </div>
);

export default LandingPage;