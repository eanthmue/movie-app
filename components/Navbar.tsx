import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Film, Tv, Smartphone, User, Search } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  // Hide navbar on player page and admin pages
  if (location.pathname.startsWith('/watch/') || location.pathname.startsWith('/admin')) {
    return null;
  }

  const navItems = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Series', icon: Tv, path: '/series' },
    { name: 'Movies', icon: Film, path: '/movies' },
    { name: 'Shorts', icon: Smartphone, path: '/shorts' },
    { name: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <>
      {/* Desktop Header */}
      <nav className="hidden fixed top-0 w-full z-50 bg-gradient-to-b from-black/90 to-transparent px-8 py-4 items-center justify-between transition-all duration-300">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-bold text-brand-500 tracking-tighter uppercase">Latest Channel</Link>
          <div className="flex gap-6">
            {navItems.slice(0, 4).map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-sm font-medium hover:text-white transition-colors ${isActive(item.path) ? 'text-white' : 'text-gray-300'
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/search">
            <Search className="w-5 h-5 text-gray-300 hover:text-white cursor-pointer" />
          </Link>
          <Link to="/profile">
            <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-xs font-bold">
              <User className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 w-full z-50 bg-black/95 backdrop-blur-lg border-t border-white/10 safe-area-bottom">
        <div className="flex justify-around items-center h-16">
          {navItems.slice(0, 5).map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${active ? 'text-white' : 'text-gray-500'
                  }`}
              >
                <item.icon className={`w-5 h-5 ${active ? 'fill-current' : ''}`} strokeWidth={active ? 2.5 : 2} />
                <span className="text-[10px] font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Top Bar for Search/Logo */}
      <div className="fixed top-0 w-full z-40 bg-gradient-to-b from-black/90 to-transparent px-4 py-4 flex justify-between items-center pointer-events-none">
        <Link to="/" className="text-lg font-bold text-brand-500 tracking-tighter uppercase pointer-events-auto">LATEST CHANNEL</Link>
        <Link to="/search" className="pointer-events-auto p-2 bg-black/20 backdrop-blur-sm rounded-full">
          <Search className="w-5 h-5 text-white" />
        </Link>
      </div>
    </>
  );
};

export default Navbar;