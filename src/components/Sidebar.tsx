import React from 'react';
import Navigation from './Navigation';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100">
      <Navigation />
    </aside>
  );
};

export default Sidebar;
