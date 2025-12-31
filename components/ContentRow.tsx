import React from 'react';
import { Link } from 'react-router-dom';
import { Video } from '../types';

interface ContentRowProps {
  title: string;
  videos: Video[];
  isVertical?: boolean; // For "Top 10" style or Poster style
}

const ContentRow: React.FC<ContentRowProps> = ({ title, videos, isVertical = false }) => {
  if (videos.length === 0) return null;

  return (
    <div className="py-4 md:py-8 space-y-4">
      <h2 className="text-xl md:text-2xl font-bold text-white px-4 md:px-12">{title}</h2>

      <div className="relative group">
        <div className="flex overflow-x-auto gap-4 px-4 md:px-12 pb-4 no-scrollbar scroll-smooth items-start">
          {videos.map((video) => (
            <Link
              key={video.id}
              to={`/browse/${video.id}`}
              className={`flex-none group cursor-pointer ${isVertical ? 'w-32 md:w-48' : 'w-64 md:w-80'
                }`}
            >
              <div className={`relative overflow-hidden rounded-md transition-shadow duration-300 shadow-lg group-hover:shadow-brand-500/20 ${isVertical ? 'aspect-[2/3]' : 'aspect-video'
                }`}>
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Play Icon Overlay on Hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-brand-500/90 rounded-full p-3 backdrop-blur-sm">
                    <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                </div>
              </div>

              <div className="mt-3 px-1">
                <h3 className="text-white font-bold text-sm truncate group-hover:text-brand-500 transition-colors">{video.title}</h3>
                <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                  <span>{video.year}</span>
                  {!isVertical && video.genres[0] && (
                    <>
                      <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                      <span className="truncate max-w-[100px]">{video.genres[0]}</span>
                    </>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentRow;