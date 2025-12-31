import React, { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { Video } from '../types';

const ShortItem = ({ video, isActive }: { video: Video; isActive: boolean }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (isActive) {
      videoRef.current?.play().catch(() => setIsPlaying(false));
      setIsPlaying(true);
    } else {
      videoRef.current?.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current?.pause();
    } else {
      videoRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareData = {
      title: `Watch ${video.title}`,
      text: `Check out this short: ${video.title}`,
      url: window.location.href, // ideally direct link to short
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) { console.log(err); }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard');
    }
  };

  return (
    <div className="relative w-full h-full bg-black snap-start shrink-0">
      {/* Video */}
      <video
        ref={videoRef}
        src={video.videoUrl}
        className="w-full h-full object-cover"
        loop
        muted={isMuted}
        playsInline
        onClick={togglePlay}
      />

      {/* Play/Pause Overlay Icon (fades out) */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/20">
          <Play className="w-16 h-16 text-white/80 fill-white/80" />
        </div>
      )}

      {/* Right Sidebar Actions */}
      <div className="absolute right-4 bottom-24 flex flex-col items-center space-y-6 z-20">
        <div className="flex flex-col items-center space-y-1">
          <button 
            onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
            className={`p-3 rounded-full bg-black/40 backdrop-blur-sm transition-transform active:scale-90 ${liked ? 'text-brand-500' : 'text-white'}`}
          >
            <Heart className={`w-7 h-7 ${liked ? 'fill-current' : ''}`} />
          </button>
          <span className="text-xs font-bold shadow-black drop-shadow-md">12.5K</span>
        </div>
        
        <div className="flex flex-col items-center space-y-1">
          <button className="p-3 rounded-full bg-black/40 backdrop-blur-sm text-white">
            <MessageCircle className="w-7 h-7" />
          </button>
          <span className="text-xs font-bold shadow-black drop-shadow-md">842</span>
        </div>

        <button 
          onClick={handleShare}
          className="p-3 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-brand-600/50 transition-colors"
        >
          <Share2 className="w-7 h-7" />
        </button>

         <button onClick={toggleMute} className="p-3 rounded-full bg-black/40 backdrop-blur-sm text-white mt-4">
          {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-0 left-0 w-full p-4 pb-20 bg-gradient-to-t from-black/90 to-transparent z-10">
        <div className="max-w-[80%] space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gray-300 overflow-hidden">
                <img src={`https://ui-avatars.com/api/?name=${video.title}&background=random`} alt="user" />
            </div>
            <h3 className="font-bold text-white shadow-black drop-shadow-md truncate">@creator_{video.id}</h3>
            <button className="px-2 py-0.5 text-xs font-bold border border-white rounded-full">Follow</button>
          </div>
          <p className="text-sm text-gray-100 line-clamp-2">{video.description}</p>
          <div className="flex items-center space-x-2 text-xs font-bold text-white/80">
            <span>🎵 Original Sound - {video.title}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Shorts = () => {
  const { videos } = useContent();
  const shorts = videos.filter(v => v.type === 'short');
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const index = Math.round(container.scrollTop / container.clientHeight);
      setActiveIndex(index);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="h-[100dvh] w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar bg-black"
    >
      {shorts.map((video, index) => (
        <div key={video.id} className="h-full w-full snap-start">
           <ShortItem video={video} isActive={index === activeIndex} />
        </div>
      ))}
    </div>
  );
};

export default Shorts;