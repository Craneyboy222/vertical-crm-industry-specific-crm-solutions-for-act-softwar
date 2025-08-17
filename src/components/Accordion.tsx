import React, { useState } from 'react';

type AccordionProps = {
  title: string;
  content: string;
};

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border rounded mb-2">
      <button
        onClick={toggleAccordion}
        className="w-full text-left p-2 bg-gray-100 flex justify-between"
        aria-expanded={isOpen}
      >
        <span>{title}</span>
        <span>{isOpen ? '-' : '+'}</span>
      </button>
      {isOpen && <div className="p-2">{content}</div>}
    </div>
  );
};

export default Accordion;
