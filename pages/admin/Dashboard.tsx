import React from 'react';
import { Users, PlayCircle, Eye, TrendingUp } from 'lucide-react';
import { useContent } from '../../context/ContentContext';

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-lg ${color} bg-opacity-20`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
      <span className="text-green-500 text-sm font-medium flex items-center">
        <TrendingUp className="w-3 h-3 mr-1" /> +12%
      </span>
    </div>
    <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-white mt-1">{value}</p>
  </div>
);

const Dashboard = () => {
  const { videos } = useContent();
  const moviesCount = videos.filter(v => v.type === 'movie').length;
  const seriesCount = videos.filter(v => v.type === 'series').length;
  const shortsCount = videos.filter(v => v.type === 'short').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back, Admin.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Videos" 
          value={videos.length} 
          icon={PlayCircle} 
          color="text-blue-500 bg-blue-500" 
        />
        <StatCard 
          title="Total Users" 
          value="14,203" 
          icon={Users} 
          color="text-purple-500 bg-purple-500" 
        />
        <StatCard 
          title="Active Streams" 
          value="1,045" 
          icon={Eye} 
          color="text-brand-500 bg-brand-500" 
        />
        <StatCard 
          title="Shorts Views" 
          value="85.2K" 
          icon={TrendingUp} 
          color="text-green-500 bg-green-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <h2 className="text-xl font-bold mb-6">Content Distribution</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Movies</span>
              <span className="text-gray-400">{moviesCount} titles</span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${(moviesCount / videos.length) * 100}%` }}></div>
            </div>

            <div className="flex items-center justify-between">
              <span>TV Series</span>
              <span className="text-gray-400">{seriesCount} titles</span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${(seriesCount / videos.length) * 100}%` }}></div>
            </div>

            <div className="flex items-center justify-between">
              <span>Shorts</span>
              <span className="text-gray-400">{shortsCount} titles</span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-2">
              <div className="bg-brand-500 h-2 rounded-full" style={{ width: `${(shortsCount / videos.length) * 100}%` }}></div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[1,2,3,4].map((_, i) => (
              <div key={i} className="flex items-center gap-4 pb-4 border-b border-zinc-800 last:border-0">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                  <Users className="w-5 h-5 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-medium">New user registration</p>
                  <p className="text-xs text-gray-500">{i * 15 + 2} minutes ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;