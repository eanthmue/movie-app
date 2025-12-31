import React from 'react';
import { Eye, Clock, Map } from 'lucide-react';

const Analytics = () => {
  // Mock Data for charts
  const viewsData = [65, 40, 80, 55, 90, 70, 85];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Views Chart */}
        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Eye className="w-5 h-5 text-brand-500" /> Weekly Views
            </h2>
            <select className="bg-zinc-800 border-none text-sm rounded px-2 py-1">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-2">
            {viewsData.map((value, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                 <div 
                   className="w-full bg-zinc-700 hover:bg-brand-600 transition-all rounded-t-sm relative"
                   style={{ height: `${value}%` }}
                 >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {value * 100}
                    </div>
                 </div>
                 <span className="text-xs text-gray-500">{days[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Watch Time */}
        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
           <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-500" /> Peak Hours
            </h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="w-16 text-sm text-gray-400">8 PM</span>
              <div className="flex-1 h-4 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[85%]"></div>
              </div>
              <span className="text-xs font-bold">85%</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-16 text-sm text-gray-400">9 PM</span>
              <div className="flex-1 h-4 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[92%]"></div>
              </div>
              <span className="text-xs font-bold">92%</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-16 text-sm text-gray-400">10 PM</span>
              <div className="flex-1 h-4 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[60%]"></div>
              </div>
              <span className="text-xs font-bold">60%</span>
            </div>
             <div className="flex items-center gap-4">
              <span className="w-16 text-sm text-gray-400">11 PM</span>
              <div className="flex-1 h-4 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[40%]"></div>
              </div>
              <span className="text-xs font-bold">40%</span>
            </div>
          </div>
        </div>

        {/* Demographics */}
        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 lg:col-span-2">
           <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
              <Map className="w-5 h-5 text-purple-500" /> Top Locations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-zinc-800/50 p-4 rounded-lg">
                  <h3 className="text-gray-400 text-sm mb-1">United States</h3>
                  <p className="text-2xl font-bold">45%</p>
                  <div className="h-1 w-full bg-zinc-700 mt-2 rounded-full"><div className="h-1 bg-purple-500 w-[45%]"></div></div>
               </div>
               <div className="bg-zinc-800/50 p-4 rounded-lg">
                  <h3 className="text-gray-400 text-sm mb-1">United Kingdom</h3>
                  <p className="text-2xl font-bold">20%</p>
                  <div className="h-1 w-full bg-zinc-700 mt-2 rounded-full"><div className="h-1 bg-purple-500 w-[20%]"></div></div>
               </div>
               <div className="bg-zinc-800/50 p-4 rounded-lg">
                  <h3 className="text-gray-400 text-sm mb-1">Germany</h3>
                  <p className="text-2xl font-bold">15%</p>
                  <div className="h-1 w-full bg-zinc-700 mt-2 rounded-full"><div className="h-1 bg-purple-500 w-[15%]"></div></div>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;