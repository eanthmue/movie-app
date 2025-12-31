import React, { createContext, useContext, useState, useEffect, PropsWithChildren } from 'react';
import { Video, ContentState } from '../types';
import { fetchVideos } from '../services/mockData';

const ContentContext = createContext<ContentState | undefined>(undefined);

export const ContentProvider = ({ children }: PropsWithChildren) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [myList, setMyList] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initial Data Fetch
    const loadContent = async () => {
      setIsLoading(true);
      // Check if we have videos in local storage from admin edits
      const storedVideos = localStorage.getItem('streamflow_videos_v3');

      if (storedVideos) {
        setVideos(JSON.parse(storedVideos));
        setIsLoading(false);
      } else {
        const data = await fetchVideos();
        setVideos(data);
        localStorage.setItem('streamflow_videos_v3', JSON.stringify(data));
        setIsLoading(false);
      }
    };

    loadContent();

    // Load User List from LocalStorage
    const storedList = localStorage.getItem('streamflow_mylist');
    if (storedList) {
      setMyList(JSON.parse(storedList));
    }
  }, []);

  const addToList = (id: string) => {
    const newList = [...myList, id];
    setMyList(newList);
    localStorage.setItem('streamflow_mylist', JSON.stringify(newList));
  };

  const removeFromList = (id: string) => {
    const newList = myList.filter(itemId => itemId !== id);
    setMyList(newList);
    localStorage.setItem('streamflow_mylist', JSON.stringify(newList));
  };

  const isInList = (id: string) => {
    return myList.includes(id);
  };

  const addVideo = (video: Video) => {
    const newVideos = [video, ...videos];
    setVideos(newVideos);
    localStorage.setItem('streamflow_videos_v3', JSON.stringify(newVideos));
  };

  const deleteVideo = (id: string) => {
    const newVideos = videos.filter(v => v.id !== id);
    setVideos(newVideos);
    localStorage.setItem('streamflow_videos_v3', JSON.stringify(newVideos));
  };

  return (
    <ContentContext.Provider value={{ videos, myList, isLoading, addToList, removeFromList, isInList, addVideo, deleteVideo }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};