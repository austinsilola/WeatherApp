import React, { useState } from 'react';

interface Props {
  onSearch: (location: string) => void;
}

const LocationSearch: React.FC<Props> = ({ onSearch }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="location-search">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search for a city..."
      />
      <button type="submit">Search</button>
    </form>
  );
};

export default LocationSearch;