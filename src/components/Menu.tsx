import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

interface MenuItemProps {
  label: string;
  to: string;
}

interface MenuProps {
  items: MenuItemProps[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav aria-label="Main Menu">
      <ul className="flex flex-col space-y-2">
        {items.map((item, idx) => (
          <li key={idx}>
            <NavLink
              to={item.to}
              className="block px-4 py-2 text-gray-700 hover:bg-gray-200 rounded"
              activeClassName="bg-blue-500 text-white"
              aria-label={`Navigate to ${item.label}`}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

Menu.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      to: PropTypes.string.isRequired
    })
  ).isRequired
};

export default Menu;
