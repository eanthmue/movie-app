import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import { useNavigate } from 'react-router-dom';
import {
  LogOut,
  Settings,
  User as UserIcon,
  ShieldCheck,
  Bell,
  HelpCircle,
  ChevronRight,
  Camera,
  Share2,
  ArrowLeft,
  Lock,
  FileText
} from 'lucide-react';

const Profile = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { videos, myList } = useContent();
  const navigate = useNavigate();

  const myListVideos = videos.filter(v => myList.includes(v.id));

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4 pt-20">
        <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mb-4">
          <UserIcon className="w-10 h-10 text-gray-400" />
        </div>
        <h1 className="text-2xl font-bold">Sign in to view your profile</h1>
        <p className="text-gray-400 max-w-sm">Save your favorites, sync your watch history across devices, and more.</p>
        <button
          onClick={() => navigate('/login')}
          className="bg-brand-600 text-white px-8 py-3 rounded-full font-bold w-full max-w-xs"
        >
          Sign In / Register
        </button>
      </div>
    );
  }

  const SettingsItem = ({ icon: Icon, label, onClick, badge }: { icon: any, label: string, onClick?: () => void, badge?: number }) => (
    <div
      onClick={onClick}
      className="flex items-center justify-between p-4 hover:bg-zinc-700/50 cursor-pointer transition-colors first:rounded-t-xl last:rounded-b-xl bg-zinc-800/50 border-b border-zinc-700/50 last:border-0"
    >
      <div className="flex items-center gap-4">
        <div className="p-2 bg-indigo-500/10 rounded-full text-indigo-400">
          <Icon className="w-5 h-5" />
        </div>
        <span className="font-medium text-white">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {badge && (
          <span className="bg-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {badge}
          </span>
        )}
        <ChevronRight className="w-5 h-5 text-gray-500" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-20 pb-20 px-4 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold flex-1 text-center pr-10">Profile</h1>
      </div>

      {/* Profile Info */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-zinc-800">
            <img
              src="./assets/images/profile-placeholder.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <button className="absolute bottom-0 right-0 bg-white text-brand-900 p-1.5 rounded-full shadow-lg hover:bg-gray-100 transition-colors">
            <Camera className="w-4 h-4" />
          </button>
        </div>

        <h2 className="text-2xl font-bold mb-1">Jane Doe</h2>
        <p className="text-indigo-400 font-medium text-sm mb-6">Create the Future</p>

        <div className="flex gap-4">
          <button className="bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors text-sm">
            Edit Profile
          </button>
          <button className="bg-zinc-800 hover:bg-zinc-700 text-white p-2.5 rounded-full transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Account & Settings */}
      <div className="space-y-6 mb-8">
        <div>
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 px-2">Account & Settings</h3>
          <div className="flex flex-col rounded-xl overflow-hidden">
            <SettingsItem icon={UserIcon} label="Personal Info" />
            <SettingsItem icon={ShieldCheck} label="Login & Security" />
            <SettingsItem icon={Lock} label="Privacy" />
            <SettingsItem icon={Bell} label="Notifications" badge={2} />
          </div>
        </div>

        {/* Support & Logout */}
        <div className="flex flex-col gap-3">
          <div className="bg-zinc-800/50 rounded-xl overflow-hidden">
            <SettingsItem icon={HelpCircle} label="Help & Support" />
          </div>

          <button
            onClick={() => { logout(); navigate('/'); }}
            className="w-full bg-white text-red-500 font-bold py-4 rounded-xl hover:bg-gray-50 transition-colors mt-2"
          >
            Log Out
          </button>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6">Version 4.2.0 (Build 2091)</p>
      </div>

      <hr className="border-zinc-800 mb-8" />
    </div>
  );
};

export default Profile;