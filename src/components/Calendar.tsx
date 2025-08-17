import React from 'react';
import { Calendar as ReactCalendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

interface CalendarProps {
  value: Date;
  onChange: (date: Date) => void;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ value, onChange, className }) => {
  return (
    <div className={className} aria-label="Calendar">
      <ReactCalendar onChange={onChange} value={value} />
    </div>
  );
};

export default Calendar;