import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlayCircle, FileText, Lock } from 'lucide-react';
import api from '../api/axios';

const SubjectPage = () => {
  const { id } = useParams();
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/content/subjects/${id}`)
      .then(res => setSubject(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!subject) return <div className="min-h-screen flex items-center justify-center">Subject not found</div>;

  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      
      {/* HEADER */}
      <div className={`w-full h-64 rounded-3xl bg-gradient-to-r ${subject.gradient || 'from-gray-800 to-black'} relative overflow-hidden mb-12 shadow-2xl flex items-center justify-center`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="text-center relative z-10 text-white p-6">
          <h1 className="text-5xl font-bold mb-2">{subject.title}</h1>
          <p className="text-lg opacity-90">{subject.description}</p>
        </div>
      </div>

      {/* CHAPTER GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subject.chapters.map((chapter, index) => (
          <ChapterCard key={chapter.id} chapter={chapter} index={index} />
        ))}
      </div>
    </div>
  );
};

// Helper Component for individual cards
const ChapterCard = ({ chapter, index }) => {
  // Extract YouTube ID for Thumbnail
  const getYoutubeId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url?.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getYoutubeId(chapter.videoUrl);
  const thumbnailUrl = videoId 
    ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` 
    : 'https://via.placeholder.com/320x180?text=No+Video';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass p-4 rounded-2xl hover:bg-white/80 transition-all group relative overflow-hidden"
    >
      <Link to={`/watch/${chapter.id}`} className="block">
        {/* Thumbnail */}
        <div className="relative h-48 rounded-xl overflow-hidden mb-4 shadow-md">
          <img src={thumbnailUrl} alt={chapter.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
            <PlayCircle size={48} className="text-white opacity-80 group-hover:scale-110 transition-transform" />
          </div>
          
          {/* Badge for Free/Premium */}
          {!chapter.isFree && (
            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <Lock size={10} /> Premium
            </div>
          )}
        </div>

        {/* Info */}
        <h3 className="text-xl font-bold text-ios-dark mb-1 line-clamp-2">{chapter.title}</h3>
        <p className="text-ios-gray text-sm mb-4">Chapter {index + 1}</p>
        
        {/* Action Bar */}
        <div className="flex items-center gap-2">
          <span className="text-blue-600 text-sm font-medium flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-lg">
             Watch Now
          </span>
          {chapter.notesUrl && (
            <span className="text-purple-600 text-sm font-medium flex items-center gap-1 bg-purple-50 px-3 py-1.5 rounded-lg">
              <FileText size={14} /> Notes
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default SubjectPage;