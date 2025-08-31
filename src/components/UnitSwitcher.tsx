import React from 'react';

interface Props {
  units: 'metric' | 'imperial';
  onUnitChange: (units: 'metric' | 'imperial') => void;
}

const UnitSwitcher: React.FC<Props> = ({ units, onUnitChange }) => (
  <div className="unit-switcher">
    <button onClick={() => onUnitChange('metric')} className={units === 'metric' ? 'active' : ''}>°C</button>
    <button onClick={() => onUnitChange('imperial')} className={units === 'imperial' ? 'active' : ''}>°F</button>
  </div>
);

export default UnitSwitcher;