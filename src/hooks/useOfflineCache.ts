import { useEffect, useState } from 'react';

const CACHE_KEY = 'weatherData';

const useOfflineCache = () => {
  const [cachedData, setCachedData] = useState(() => {
    const savedData = localStorage.getItem(CACHE_KEY);
    return savedData ? JSON.parse(savedData) : {};
  });

  const saveToCache = (location, data) => {
    const updatedCache = { ...cachedData, [location]: data };
    setCachedData(updatedCache);
    localStorage.setItem(CACHE_KEY, JSON.stringify(updatedCache));
  };

  const getFromCache = (location) => {
    return cachedData[location] || null;
  };

  const clearCache = () => {
    setCachedData({});
    localStorage.removeItem(CACHE_KEY);
  };

  useEffect(() => {
    const handleStorageChange = () => {
      const savedData = localStorage.getItem(CACHE_KEY);
      setCachedData(savedData ? JSON.parse(savedData) : {});
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return { saveToCache, getFromCache, clearCache };
};

export default useOfflineCache;