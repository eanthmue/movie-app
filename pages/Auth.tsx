import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Play, ArrowLeft } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // If already logged in, redirect
  React.useEffect(() => {
    if (isAuthenticated) {
      // @ts-ignore
      const from = location.state?.from?.pathname || "/profile";
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      await login(email);
    } else {
      await register(email, name);
    }
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop"
          className="w-full h-full object-cover opacity-50"
          alt="Cinema Background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black"></div>
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 z-20 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <div className="relative z-10 w-full max-w-md">
        {/* Play Icon Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-brand-500 rounded-3xl flex items-center justify-center shadow-[0_0_30px_rgba(229,9,20,0.5)] transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <Play className="w-12 h-12 text-white fill-white ml-1" />
          </div>
        </div>

        <div className="bg-zinc-900/80 backdrop-blur-xl p-8 rounded-3xl border border-white/5 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              {isLogin ? 'Welcome Back' : 'Register'}
            </h1>
            <p className="text-gray-400 text-sm">
              {isLogin ? 'Log in to continue watching' : 'Sign up to start your journey'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-gray-400 group-focus-within:text-brand-500 transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  </span>
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-2xl px-4 py-4 pl-12 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500/50 focus:bg-zinc-800 focus:ring-1 focus:ring-brand-500/50 transition-all duration-300"
                  placeholder="Full Name"
                  required
                />
              </div>
            )}

            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="w-5 h-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-2xl px-4 py-4 pl-12 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500/50 focus:bg-zinc-800 focus:ring-1 focus:ring-brand-500/50 transition-all duration-300"
                placeholder="Email or Username"
                required
              />
            </div>

            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-2xl px-4 py-4 pl-12 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500/50 focus:bg-zinc-800 focus:ring-1 focus:ring-brand-500/50 transition-all duration-300"
                placeholder="Password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button type="button" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-brand-900/20 active:scale-[0.98] transition-all duration-200 mt-2"
            >
              {isLogin ? 'Log In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="h-[1px] bg-white/10 flex-1"></div>
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Or continue with</span>
            <div className="h-[1px] bg-white/10 flex-1"></div>
          </div>

          <div className="flex gap-4 mt-6">
            <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl py-3 flex items-center justify-center transition-colors">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .533 5.347.533 12S5.867 24 12.48 24c3.44 0 6.04-1.133 7.973-3.267 1.96-2.147 2.533-5.213 2.533-7.733 0-.773-.067-1.48-.187-2.08h-10.32z" />
              </svg>
            </button>
            <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl py-3 flex items-center justify-center transition-colors">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>
          </div>

          <div className="mt-8 text-center text-gray-500 text-sm">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-brand-500 hover:text-brand-400 font-semibold hover:underline transition-colors"
            >
              {isLogin ? 'Register' : 'Log In'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;