import React from 'react';

type FilterProps = {
  options: Array<{ value: string; label: string }>;
  onFilterChange: (selected: string) => void;
};

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange(event.target.value);
  };

  return (
    <select
      onChange={handleSelectChange}
      className="p-2 border rounded focus:outline-none focus:ring"
      aria-label="Filter"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Filter;
