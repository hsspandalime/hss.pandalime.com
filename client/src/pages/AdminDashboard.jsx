import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { UploadCloud, CheckCircle, Video, FileText, Presentation } from 'lucide-react'; // <--- Added Presentation here

const AdminDashboard = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Initial State
  const [formData, setFormData] = useState({
    title: '',
    subjectId: '',
    videoUrl: '',
    notesUrl: '',
    slidesUrl: '', // <--- Added this
    isFree: false
  });

  // Fetch subjects on load
  useEffect(() => {
    api.get('/content/subjects').then(res => setSubjects(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.subjectId) return alert("Please select a subject");

    setLoading(true);
    try {
      await api.post('/content/chapters', formData);
      alert("Chapter Uploaded Successfully!");
      // Reset form but keep subject selected for faster uploads
      setFormData({ 
        ...formData, 
        title: '', 
        videoUrl: '', 
        notesUrl: '', 
        slidesUrl: '' 
      });
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 flex justify-center pb-12">
      <div className="w-full max-w-2xl bg-white p-8 rounded-3xl shadow-xl border border-gray-100 h-fit">
        
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
          <div className="bg-blue-100 p-3 rounded-xl">
            <UploadCloud className="text-blue-600" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-ios-dark">Upload Content</h1>
            <p className="text-ios-gray text-sm">Add new videos & slides to the platform</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          
          {/* Subject Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
            <select 
              className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:border-blue-500 transition-colors"
              value={formData.subjectId}
              onChange={(e) => setFormData({...formData, subjectId: e.target.value})}
              required
            >
              <option value="">Select a Subject...</option>
              {subjects.map(sub => (
                <option key={sub.id} value={sub.id}>{sub.title}</option>
              ))}
            </select>
          </div>

          {/* Chapter Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Chapter Name</label>
            <input 
              type="text" 
              placeholder="e.g. Electric Charges & Fields"
              className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:border-blue-500"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Video size={16} /> Video URL
              </label>
              <input 
                type="url" 
                placeholder="https://youtube.com/..."
                className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:border-blue-500"
                value={formData.videoUrl}
                onChange={(e) => setFormData({...formData, videoUrl: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <FileText size={16} /> Notes URL (PDF)
              </label>
              <input 
                type="url" 
                placeholder="https://drive.google.com/..."
                className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:border-blue-500"
                value={formData.notesUrl}
                onChange={(e) => setFormData({...formData, notesUrl: e.target.value})}
              />
            </div>
            
            {/* NEW SLIDES INPUT */}
            <div className="md:col-span-2">
               <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Presentation size={16} /> Slides URL (Canva/Google Embed)
              </label>
              <input 
                type="url" 
                placeholder="https://canva.com/... or Google Slides Link"
                className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:border-blue-500"
                value={formData.slidesUrl}
                onChange={(e) => setFormData({...formData, slidesUrl: e.target.value})}
              />
            </div>
          </div>

          {/* Free Checkbox */}
          <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-100 cursor-pointer" onClick={() => setFormData({...formData, isFree: !formData.isFree})}>
            <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${formData.isFree ? 'bg-green-500 border-green-500' : 'border-gray-300 bg-white'}`}>
              {formData.isFree && <CheckCircle size={14} className="text-white" />}
            </div>
            <span className="text-green-800 font-medium select-none">Mark as Free Content (Demo)</span>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-ios-dark text-white py-4 rounded-xl font-bold text-lg hover:bg-black transition-all active:scale-[0.98]"
          >
            {loading ? 'Uploading...' : 'Publish Chapter'}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;