import React from 'react';
import type { Location } from '../types';

interface Props {
  locations: Location[];
  currentLocation: Location | null;
  onLocationSelect: (location: Location) => void;
}

const LocationList: React.FC<Props> = ({ locations, currentLocation, onLocationSelect }) => (
  <div className="location-list">
    <h3>Locations</h3>
    <ul>
      {currentLocation && (
        <li key="current-location">
          <button onClick={() => onLocationSelect(currentLocation)}>
            📍 {currentLocation.name}
          </button>
        </li>
      )}
      {locations.map((loc) => (
        <li key={loc.name}>
          <button onClick={() => onLocationSelect(loc)}>{loc.name}</button>
        </li>
      ))}
    </ul>
  </div>
);

export default LocationList;