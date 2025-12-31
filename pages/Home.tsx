import React from 'react';
import { useContent } from '../context/ContentContext';
import Hero from '../components/Hero';
import ContentRow from '../components/ContentRow';

const Home = () => {
  const { videos, isLoading } = useContent();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  // Fallback if no videos are found
  if (videos.length === 0) return null;

  const featured = videos.find(v => v.trending && v.type !== 'short') || videos[0];
  const trending = videos.filter(v => v.trending && v.id !== featured.id);
  const movies = videos.filter(v => v.type === 'movie' && v.id !== featured.id);
  const series = videos.filter(v => v.type === 'series' && v.id !== featured.id);
  const docs = videos.filter(v => v.genres.includes('Documentary'));
  console.log(trending);
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Hero video={featured} />
      <div className="relative z-10 -mt-20 md:-mt-32 bg-gradient-to-t from-dark-900 to-transparent pt-20 md:pt-32 space-y-2">
        <ContentRow title="Trending Now" videos={trending} />
        <ContentRow title="Blockbuster Movies" videos={movies} />
        <ContentRow title="Binge-worthy Series" videos={series} />
        {docs.length > 0 && <ContentRow title="Documentaries" videos={docs} />}
      </div>
    </div>
  );
};

export default Home;