import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, CheckCircle, Loader2, Presentation, X, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import PremiumLock from '../components/PremiumLock';

const WatchPage = () => {
  const { chapterId } = useParams();
  const navigate = useNavigate();
  const [chapter, setChapter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSlides, setShowSlides] = useState(false); // State for Hype Mode

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isPremium = user?.isPremium === true;

  useEffect(() => {
    const fetchChapter = async () => {
      try {
        const res = await api.get(`/content/chapters/${chapterId}`);
        setChapter(res.data);
      } catch (error) {
        console.error("Error", error);
      } finally {
        setLoading(false);
      }
    };
    fetchChapter();
  }, [chapterId]);

  const getYoutubeId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white"><Loader2 className="animate-spin" /></div>;
  if (!chapter) return <div className="min-h-screen bg-black text-white p-10">Chapter not found</div>;

  const isLocked = !chapter.isFree && !isPremium;

  return (
    <div className="min-h-screen bg-black text-white relative">
      
      {/* --- HYPE MODE SLIDES OVERLAY --- */}
      <AnimatePresence>
        {showSlides && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
          >
            {/* Header */}
            <div className="absolute top-6 right-6 flex gap-4">
              <button onClick={() => setShowSlides(false)} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="text-center mb-6">
              <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-bold text-xl tracking-widest uppercase">
                Mission Briefing
              </h2>
              <p className="text-gray-400 text-sm">Focus Mode Active</p>
            </div>

            {/* Slides Container */}
            <div className="w-full max-w-6xl h-[80vh] bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.3)] relative group">
              {chapter.slidesUrl ? (
                <iframe 
                  src={chapter.slidesUrl.replace('/edit', '/embed').replace('/view', '/embed')} 
                  className="w-full h-full" 
                  title="Slides"
                  allowFullScreen
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">No Slides Uploaded</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Navbar */}
      <nav className="h-16 flex items-center px-6 border-b border-gray-800">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
      </nav>

      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content */}
        <div className="lg:col-span-2">
          {isLocked ? (
            <PremiumLock />
          ) : (
            <div className="aspect-video w-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-800 relative">
               <iframe 
                 width="100%" 
                 height="100%" 
                 src={`https://www.youtube.com/embed/${getYoutubeId(chapter.videoUrl)}?rel=0`} 
                 title={chapter.title}
                 frameBorder="0" 
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                 allowFullScreen
               ></iframe>
            </div>
          )}

          <div className="mt-6">
            <h1 className="text-3xl font-bold">{chapter.title}</h1>
            <p className="text-gray-400 mt-2">
              {isLocked ? "This content is locked." : "Master this concept instantly."}
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 h-fit">
          <h3 className="font-semibold text-lg mb-4 text-gray-200">Study Resources</h3>
          
          {/* --- NEW HYPE SLIDES BUTTON --- */}
          {chapter.slidesUrl && !isLocked && (
            <button 
              onClick={() => setShowSlides(true)}
              className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-900/40 to-blue-800/40 border border-blue-500/30 rounded-xl mb-3 group hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500 rounded-lg text-white shadow-lg">
                  <Presentation size={20} />
                </div>
                <div className="text-left">
                  <div className="font-bold text-blue-100">Launch Slides</div>
                  <div className="text-xs text-blue-300">Briefing Mode</div>
                </div>
              </div>
              <Maximize2 size={16} className="text-blue-400 group-hover:scale-125 transition-transform"/>
            </button>
          )}

          {chapter.notesUrl && (
            <a href={isLocked ? '#' : chapter.notesUrl} target="_blank" rel="noreferrer" className={`w-full flex items-center justify-between p-4 bg-gray-800 rounded-xl mb-3 group transition-colors ${isLocked ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-700'}`}>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                  <FileText size={20} />
                </div>
                <div className="text-left">
                  <div className="font-medium">Chapter Notes</div>
                  <div className="text-xs text-gray-400">PDF Document</div>
                </div>
              </div>
            </a>
          )}

          <div className="mt-8 pt-8 border-t border-gray-800">
             <button disabled={isLocked} className="w-full py-3 rounded-xl border border-green-500/30 text-green-400 hover:bg-green-500/10 flex items-center justify-center gap-2 font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
               <CheckCircle size={18} /> Mark as Complete
             </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WatchPage;