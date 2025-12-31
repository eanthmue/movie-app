import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { Trash2, Plus, Search } from 'lucide-react';
import { Video, VideoType } from '../../types';

const VideoManager = () => {
  const { videos, addVideo, deleteVideo } = useContent();
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form State
  const [formData, setFormData] = useState<Partial<Video>>({
    title: '',
    description: '',
    type: 'movie',
    year: new Date().getFullYear(),
    rating: 'PG-13',
    genres: [],
    thumbnailUrl: '',
    duration: '',
  });

  const filteredVideos = videos.filter(v => 
    v.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.thumbnailUrl) return;

    const newVideo: Video = {
      id: Date.now().toString(),
      title: formData.title!,
      description: formData.description || 'No description provided.',
      thumbnailUrl: formData.thumbnailUrl!,
      videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', // Default
      type: formData.type as VideoType || 'movie',
      year: formData.year || 2024,
      rating: formData.rating || 'PG-13',
      genres: formData.genres?.length ? formData.genres : ['Drama'],
      duration: formData.duration || '1h 30m',
      trending: false,
    };

    addVideo(newVideo);
    setIsAdding(false);
    setFormData({ title: '', description: '', type: 'movie', year: 2024, rating: 'PG-13', genres: [], thumbnailUrl: '', duration: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-bold">Video Management</h1>
           <p className="text-gray-400">{videos.length} videos in library</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors"
        >
          {isAdding ? 'Cancel' : <><Plus className="w-4 h-4" /> Add Video</>}
        </button>
      </div>

      {isAdding && (
        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 animate-in fade-in slide-in-from-top-4">
          <h2 className="text-xl font-bold mb-4">Add New Content</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Title</label>
              <input 
                required 
                className="w-full bg-zinc-800 border border-zinc-700 rounded p-2 text-white" 
                value={formData.title} 
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
             <div className="space-y-2">
              <label className="text-sm text-gray-400">Thumbnail URL</label>
              <input 
                required 
                className="w-full bg-zinc-800 border border-zinc-700 rounded p-2 text-white" 
                value={formData.thumbnailUrl} 
                onChange={e => setFormData({...formData, thumbnailUrl: e.target.value})}
                placeholder="https://..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Type</label>
              <select 
                className="w-full bg-zinc-800 border border-zinc-700 rounded p-2 text-white"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value as VideoType})}
              >
                <option value="movie">Movie</option>
                <option value="series">Series</option>
                <option value="short">Short</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Year</label>
              <input 
                type="number" 
                className="w-full bg-zinc-800 border border-zinc-700 rounded p-2 text-white" 
                value={formData.year} 
                onChange={e => setFormData({...formData, year: parseInt(e.target.value)})}
              />
            </div>
             <div className="space-y-2 md:col-span-2">
              <label className="text-sm text-gray-400">Description</label>
              <textarea 
                className="w-full bg-zinc-800 border border-zinc-700 rounded p-2 text-white" 
                rows={3}
                value={formData.description} 
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <div className="md:col-span-2">
               <button type="submit" className="bg-brand-600 text-white px-6 py-2 rounded hover:bg-brand-700 w-full md:w-auto">Save Video</button>
            </div>
          </form>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search library..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-brand-500"
        />
        <Search className="absolute left-3 top-3.5 text-gray-500 w-5 h-5" />
      </div>

      {/* Video List */}
      <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-zinc-800/50 text-gray-400 text-sm">
            <tr>
              <th className="p-4">Content</th>
              <th className="p-4">Type</th>
              <th className="p-4">Year</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {filteredVideos.map(video => (
              <tr key={video.id} className="hover:bg-zinc-800/30 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={video.thumbnailUrl} alt="" className="w-12 h-8 object-cover rounded" />
                    <span className="font-medium">{video.title}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                    video.type === 'movie' ? 'bg-blue-500/20 text-blue-400' :
                    video.type === 'series' ? 'bg-purple-500/20 text-purple-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {video.type}
                  </span>
                </td>
                <td className="p-4 text-gray-400">{video.year}</td>
                <td className="p-4 text-right">
                  <button 
                    onClick={() => { if(window.confirm('Delete this video?')) deleteVideo(video.id) }}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredVideos.length === 0 && (
          <div className="p-8 text-center text-gray-500">No videos found.</div>
        )}
      </div>
    </div>
  );
};

export default VideoManager;