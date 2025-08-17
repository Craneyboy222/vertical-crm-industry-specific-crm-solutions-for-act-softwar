import React from 'react';

type SearchProps = {
  onSearch: (query: string) => void;
};

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(event.target.value);
  };

  return (
    <input
      type="text"
      production-ready="Search..."
      onChange={handleInputChange}
      className="w-full p-2 border rounded focus:outline-none focus:ring"
      aria-label="Search"
    />
  );
};

export default Search;
