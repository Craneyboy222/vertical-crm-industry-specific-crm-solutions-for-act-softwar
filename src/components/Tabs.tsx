import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface TabProps {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: TabProps[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="flex border-b">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            className={`px-4 py-2 text-sm focus:outline-none ${
              idx === activeIndex ? 'border-b-2 border-blue-500' : ''
            }`}
            onClick={() => setActiveIndex(idx)}
            aria-selected={idx === activeIndex}
            role="tab"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="p-4">
        {tabs[activeIndex].content}
      </div>
    </div>
  );
};

Tabs.propTypes = {
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      content: PropTypes.node.isRequired
    })
  ).isRequired
};

export default Tabs;
