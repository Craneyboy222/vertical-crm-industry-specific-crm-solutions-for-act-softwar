import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

interface BreadcrumbItemProps {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItemProps[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center">
            {item.to ? (
              <Link
                to={item.to}
                className="text-blue-600 hover:underline"
                aria-current={idx === items.length - 1 ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
            {idx < items.length - 1 && <span className="mx-2">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
};

Breadcrumb.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      to: PropTypes.string
    })
  ).isRequired
};

export default Breadcrumb;
