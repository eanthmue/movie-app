import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { Play, Plus, Check, ArrowLeft, Star, Calendar, Clock, Share2 } from 'lucide-react';
import ContentRow from '../components/ContentRow';

const Detail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { videos, isInList, addToList, removeFromList } = useContent();

  const video = videos.find(v => v.id === id);
  const inList = video ? isInList(video.id) : false;

  if (!video) {
    return <div className="min-h-screen flex items-center justify-center text-white">Video not found</div>;
  }

  const toggleList = () => {
    if (inList) removeFromList(video.id);
    else addToList(video.id);
  };

  const handleShare = async () => {
    const shareData = {
      title: `Watch ${video.title} on StreamFlow`,
      text: `Check out ${video.title}, it's amazing!`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  // Find similar videos based on first genre
  const similarVideos = videos
    .filter(v => v.id !== video.id && v.type === video.type && v.genres.some(g => video.genres.includes(g)))
    .slice(0, 10);

  return (
    <div className="min-h-screen bg-black pb-20">
      {/* Mobile Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-black/50 backdrop-blur-md rounded-full text-white"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      {/* Hero Backdrop */}
      <div className="relative w-full aspect-video md:h-[70vh] md:aspect-auto">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        {/* Desktop Title Overlay */}
        <div className="absolute bottom-0 left-0 p-8 w-full max-w-3xl hidden md:block">
          <h1 className="text-5xl font-black text-white mb-4 drop-shadow-lg">{video.title}</h1>
          <div className="flex items-center gap-4 mb-6">
            <Link
              to={`/watch/${video.id}`}
              className="bg-brand-500 text-white px-8 py-3 rounded font-bold hover:bg-brand-600 transition-colors flex items-center gap-2"
            >
              <Play className="w-5 h-5 fill-white" /> Play
            </Link>
            <button
              onClick={toggleList}
              className="bg-zinc-800/80 backdrop-blur-sm text-white px-8 py-3 rounded font-bold hover:bg-zinc-700 transition-colors flex items-center gap-2 border border-white/20"
            >
              {inList ? <Check className="w-5 h-5 text-brand-500" /> : <Plus className="w-5 h-5" />}
              {inList ? 'In My List' : 'Add to List'}
            </button>
            <button
              onClick={handleShare}
              className="bg-zinc-800/80 backdrop-blur-sm text-white px-4 py-3 rounded font-bold hover:bg-zinc-700 transition-colors flex items-center gap-2 border border-white/20"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-12 pt-4 md:pt-0 max-w-7xl mx-auto">
        {/* Mobile Title & Actions */}
        <div className="md:hidden mb-6">
          <h1 className="text-3xl font-black text-white mb-4">{video.title}</h1>
          <div className="flex flex-col gap-3">
            <Link
              to={`/watch/${video.id}`}
              className="w-full bg-brand-500 text-white py-3 rounded font-bold flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 fill-white" /> Play
            </Link>
            <div className="flex gap-3">
              <button
                onClick={toggleList}
                className="flex-1 bg-zinc-800 text-white py-3 rounded font-bold flex items-center justify-center gap-2 border border-white/10"
              >
                {inList ? <Check className="w-5 h-5 text-brand-500" /> : <Plus className="w-5 h-5" />}
                {inList ? 'My List' : 'My List'}
              </button>
              <button
                onClick={handleShare}
                className="bg-zinc-800 text-white px-6 py-3 rounded font-bold flex items-center justify-center gap-2 border border-white/10"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-[2fr_1fr] gap-8 md:gap-12">
          {/* Left Column: Metadata & Synopsis */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-gray-300">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {video.year}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {video.duration}</span>
              {video.type === 'movie' ? <span className="uppercase text-xs border border-white/30 px-1">HD</span> : null}
            </div>

            <p className="text-gray-200 text-lg leading-relaxed">
              {video.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {video.genres.map(genre => (
                <span key={genre} className="px-3 py-1 bg-zinc-800 rounded-full text-sm text-gray-300 border border-white/10">
                  {genre}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Details (Cast, etc - Mocked) */}
          <div className="space-y-6 text-sm">
            <div>
              <span className="text-gray-500 block mb-1">Cast:</span>
              <span className="text-gray-300">A-List Actor, Famous Actress, Rising Star</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">Director:</span>
              <span className="text-gray-300">Visionary Director</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">This show is:</span>
              <span className="text-gray-300">Exciting, Suspenseful, Cinematic</span>
            </div>
          </div>
        </div>

        {/* Similar Content */}
        <div className="mt-12">
          <ContentRow title="More Like This" videos={similarVideos} />
        </div>
      </div>
    </div>
  );
};

export default Detail;