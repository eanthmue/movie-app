import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext';
import { Search as SearchIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const SearchPage = () => {
  const { videos } = useContent();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(videos);

  // Filter videos excluding shorts for main search results
  const searchableVideos = videos.filter(v => v.type !== 'short');

  useEffect(() => {
    if (query.trim() === '') {
      setResults(searchableVideos);
    } else {
      const lowerQuery = query.toLowerCase();
      const filtered = searchableVideos.filter(video => 
        video.title.toLowerCase().includes(lowerQuery) || 
        video.genres.some(g => g.toLowerCase().includes(lowerQuery))
      );
      setResults(filtered);
    }
  }, [query, videos]);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 md:px-12 bg-black">
      <div className="max-w-4xl mx-auto mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search for movies, shows, genres..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-zinc-800 border border-zinc-700 text-white px-6 py-4 pl-12 rounded-full focus:outline-none focus:border-brand-500 transition-colors text-lg"
            autoFocus
          />
          <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-400">
          {query ? `Results for "${query}"` : 'Top Searches'}
        </h2>
        
        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-8">
            {results.map(video => (
              <Link to={`/browse/${video.id}`} key={video.id} className="group flex flex-col gap-2">
                <div className="relative aspect-video bg-zinc-900 rounded-md overflow-hidden shadow-sm">
                   <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                   {/* Play overlay */}
                   <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <div className="bg-brand-500/90 rounded-full p-2">
                          <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                       </div>
                   </div>
                </div>
                <div className="px-1">
                   <h3 className="font-bold text-sm text-white truncate group-hover:text-brand-500 transition-colors">{video.title}</h3>
                   <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                      <span>{video.year}</span>
                      <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                      <span className="border border-gray-600 px-1 rounded-[2px]">{video.rating}</span>
                   </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            <p className="text-xl">No results found.</p>
            <p className="text-sm">Try searching for different keywords.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;