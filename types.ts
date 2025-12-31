export type VideoType = 'movie' | 'series' | 'short';

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string; // Using a placeholder video URL for all
  type: VideoType;
  duration: string;
  rating: string;
  year: number;
  genres: string[];
  trending?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string) => Promise<void>;
  register: (email: string, name: string) => Promise<void>;
  logout: () => void;
}

export interface ContentState {
  videos: Video[];
  myList: string[]; // List of Video IDs
  isLoading: boolean;
  addToList: (id: string) => void;
  removeFromList: (id: string) => void;
  isInList: (id: string) => boolean;
  addVideo: (video: Video) => void;
  deleteVideo: (id: string) => void;
}