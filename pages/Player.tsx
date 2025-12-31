import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const Player = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { videos } = useContent();
  const video = videos.find(v => v.id === id);

  if (!video) {
    return <div className="min-h-screen flex items-center justify-center text-white">Video not found</div>;
  }

  return (
    <div className="relative w-full h-screen bg-black flex items-center justify-center group">
      {/* Back Button (visible on hover/tap) */}
      <button 
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 z-50 p-2 bg-black/50 rounded-full text-white hover:bg-white/20 transition-colors"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <video
        src={video.videoUrl}
        className="w-full h-full object-contain"
        controls
        autoPlay
        playsInline
        poster={video.thumbnailUrl}
      >
        Your browser does not support the video tag.
      </video>

      <div className="absolute top-4 right-4 z-40 bg-black/60 px-3 py-1 rounded text-white font-mono text-sm pointer-events-none">
        {video.title}
      </div>
    </div>
  );
};

export default Player;