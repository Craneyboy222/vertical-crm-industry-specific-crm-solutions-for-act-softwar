import React from 'react';

type SortProps = {
  options: Array<{ value: string; label: string }>;
  onSortChange: (selected: string) => void;
};

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onSortChange(event.target.value);
  };

  return (
    <select
      onChange={handleSelectChange}
      className="p-2 border rounded focus:outline-none focus:ring"
      aria-label="Sort"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Sort;
