import React from 'react';
import PropTypes from 'prop-types';

interface BadgeProps {
  content: number | string;
  color?: string;
}

const Badge: React.FC<BadgeProps> = ({ content, color = 'red' }) => {
  return (
    <span
      className={`inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-${color}-600 rounded-full`}
      aria-label={`Badge: ${content}`}
    >
      {content}
    </span>
  );
};

Badge.propTypes = {
  content: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  color: PropTypes.string
};

export default Badge;
