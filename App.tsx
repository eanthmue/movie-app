import React from 'react';
import { HashRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ContentProvider, useContent } from './context/ContentContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shorts from './pages/Shorts';
import Player from './pages/Player';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import Detail from './pages/Detail';
import SearchPage from './pages/Search';
import ContentRow from './components/ContentRow';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import VideoManager from './pages/admin/VideoManager';
import Analytics from './pages/admin/Analytics';

// Component for filtered content pages (Movies/Series)
const CategoryPage = ({ type, title }: { type: 'movie' | 'series', title: string }) => {
  const { videos } = useContent();
  const filtered = videos.filter(v => v.type === type);
  const action = filtered.filter(v => v.genres.includes('Action') || v.genres.includes('Sci-Fi'));
  const drama = filtered.filter(v => v.genres.includes('Drama'));
  const comedy = filtered.filter(v => v.genres.includes('Comedy'));

  return (
    <div className="pt-20 pb-20 min-h-screen">
      <h1 className="text-3xl font-bold px-4 md:px-12 mb-4">{title}</h1>
      <ContentRow title="Trending" videos={filtered.filter(v => v.trending)} />
      <ContentRow title="Action & Sci-Fi" videos={action} />
      <ContentRow title="Drama" videos={drama} />
      <ContentRow title="Comedy" videos={comedy} />
    </div>
  );
}

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <ContentProvider>
        <Router>
          <div className="bg-black min-h-screen text-white font-sans antialiased">
            <Routes>
              {/* Routes with Navbar */}
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/movies" element={<CategoryPage type="movie" title="Movies" />} />
                <Route path="/series" element={<CategoryPage type="series" title="TV Shows" />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/browse/:id" element={<Detail />} />
              </Route>
              
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                 <Route index element={<Dashboard />} />
                 <Route path="videos" element={<VideoManager />} />
                 <Route path="analytics" element={<Analytics />} />
              </Route>

              {/* Fullscreen Routes (No Navbar usually, but Layout handles logic inside Nav component) */}
              <Route path="/shorts" element={
                <>
                   <Navbar /> 
                   <Shorts />
                </>
              } />
              
              {/* Standalone Routes */}
              <Route path="/watch/:id" element={<Player />} />
              <Route path="/login" element={<Auth />} />
            </Routes>
          </div>
        </Router>
      </ContentProvider>
    </AuthProvider>
  );
};

export default App;