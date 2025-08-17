import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">CRM App</h1>
        <nav aria-label="Main Navigation">
          <Link to="/" className="mr-4 hover:underline">Home</Link>
          <Link to="/contacts" className="hover:underline">Contacts</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
