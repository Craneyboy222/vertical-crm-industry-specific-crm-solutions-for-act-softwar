import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-200 p-4">
      <ul className="space-y-2">
        <li><Link to="/dashboard" className="block hover:bg-gray-300 p-2">Dashboard</Link></li>
        <li><Link to="/contacts" className="block hover:bg-gray-300 p-2">Contacts</Link></li>
        <li><Link to="/leads" className="block hover:bg-gray-300 p-2">Leads</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;
