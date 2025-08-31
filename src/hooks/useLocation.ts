import { useState, useEffect } from 'react';
import { Location } from '../types';

const SAVED_LOCATIONS_KEY = 'weatherAppSavedLocations';

export const useLocation = () => {
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [savedLocations, setSavedLocations] = useState<Location[]>(() => {
    try {
      const stored = localStorage.getItem(SAVED_LOCATIONS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  });

  // Effect to get user's geolocation
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCurrentLocation({
          name: 'Current Location',
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      (error) => {
        console.error("Geolocation permission denied or error:", error);
      }
    );
  }, []);

  // Effect to update local storage when saved locations change
  useEffect(() => {
    localStorage.setItem(SAVED_LOCATIONS_KEY, JSON.stringify(savedLocations));
  }, [savedLocations]);

  const addSavedLocation = (location: Location) => {
    // Avoid adding duplicates
    if (!savedLocations.some(l => l.name.toLowerCase() === location.name.toLowerCase())) {
      setSavedLocations(prev => [location, ...prev]);
    }
  };

  return { currentLocation, savedLocations, addSavedLocation };
};