import React from 'react';
import { Lock, Sparkles } from 'lucide-react';

const PremiumLock = () => {
  return (
    <div className="w-full aspect-video bg-gray-900 rounded-2xl flex flex-col items-center justify-center text-center p-6 border border-gray-800 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 z-0" />
      
      <div className="z-10 bg-gray-800/50 p-4 rounded-full mb-4 backdrop-blur-md border border-gray-700">
        <Lock size={48} className="text-blue-400" />
      </div>

      <h2 className="text-2xl font-bold text-white z-10 mb-2">Premium Content</h2>
      <p className="text-gray-400 max-w-md z-10 mb-6">
        This chapter is locked. Upgrade to <b>HSS Premium</b> to unlock all videos, notes, and 100% memorisation classes.
      </p>

      <button className="z-10 flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25">
        <Sparkles size={18} /> Unlock Full Access
      </button>
    </div>
  );
};

export default PremiumLock;