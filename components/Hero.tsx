import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Info } from 'lucide-react';
import { Video } from '../types';

interface HeroProps {
  video: Video;
}

const Hero: React.FC<HeroProps> = ({ video }) => {
  return (
    <div className="relative w-full h-[70vh] md:h-[85vh]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-6 pb-24 md:pb-12 md:p-12 flex flex-col justify-end items-start space-y-4 max-w-2xl">
        <span className="px-2 py-1 text-xs font-bold bg-brand-500 rounded text-white uppercase tracking-wider shadow-sm">
          New Release
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight drop-shadow-xl">
          {video.title}
        </h1>
        <div className="flex items-center space-x-3 text-sm font-medium text-gray-200 drop-shadow-md">
          <span>{video.year}</span>
          <span>{video.duration}</span>
        </div>
        <p className="text-sm md:text-lg text-gray-200 line-clamp-3 md:line-clamp-none drop-shadow-md max-w-lg">
          {video.description}
        </p>

        <div className="flex items-center space-x-3 pt-4">
          <Link
            to={`/watch/${video.id}`}
            className="flex items-center justify-center gap-2 bg-white text-black px-8 py-3 rounded font-bold hover:bg-gray-200 transition-colors w-auto"
          >
            <Play className="w-5 h-5 fill-black" />
            Play
          </Link>
          <Link
            to={`/browse/${video.id}`}
            className="flex items-center justify-center gap-2 bg-zinc-600/60 backdrop-blur-md text-white px-8 py-3 rounded font-bold hover:bg-zinc-600/80 transition-colors"
          >
            <Info className="w-5 h-5" />
            More Info
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;