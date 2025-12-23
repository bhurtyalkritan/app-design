/**
 * Calendar Component
 * Calendar display for dates
 */

import React, { useState } from 'react';

export interface CalendarProps {
  /** Selected date */
  value?: Date;
  /** Default selected date */
  defaultValue?: Date;
  /** Change handler */
  onChange?: (date: Date) => void;
  /** Minimum selectable date */
  minDate?: Date;
  /** Maximum selectable date */
  maxDate?: Date;
  /** Disabled dates */
  disabledDates?: Date[];
  /** Highlighted dates */
  highlightedDates?: Date[];
  /** First day of week (0=Sun, 1=Mon) */
  firstDayOfWeek?: 0 | 1;
  /** Show week numbers */
  showWeekNumbers?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: { cell: 'w-7 h-7 text-xs', header: 'text-sm' },
  md: { cell: 'w-9 h-9 text-sm', header: 'text-base' },
  lg: { cell: 'w-11 h-11 text-base', header: 'text-lg' },
};

const DAYS_SHORT = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 
                'July', 'August', 'September', 'October', 'November', 'December'];

const isSameDay = (a: Date, b: Date) => 
  a.getDate() === b.getDate() && 
  a.getMonth() === b.getMonth() && 
  a.getFullYear() === b.getFullYear();

const isDateInArray = (date: Date, arr: Date[] = []) => 
  arr.some(d => isSameDay(d, date));

export const Calendar: React.FC<CalendarProps> = ({
  value,
  defaultValue,
  onChange,
  minDate,
  maxDate,
  disabledDates = [],
  highlightedDates = [],
  firstDayOfWeek = 0,
  showWeekNumbers = false,
  size = 'md',
  className = '',
}) => {
  const [selectedDate, setSelectedDate] = useState(defaultValue);
  const [viewDate, setViewDate] = useState(value || defaultValue || new Date());

  const currentValue = value !== undefined ? value : selectedDate;
  const { cell: cellSize, header: headerSize } = sizeMap[size];

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handleDateClick = (date: Date) => {
    if (value === undefined) setSelectedDate(date);
    onChange?.(date);
  };

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const isDisabled = (date: Date) => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return isDateInArray(date, disabledDates);
  };

  const renderDays = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const today = new Date();
    
    const days: React.ReactNode[] = [];
    const offset = (firstDay - firstDayOfWeek + 7) % 7;

    // Previous month's days
    const prevMonth = new Date(year, month, 0);
    const prevDays = prevMonth.getDate();
    for (let i = offset - 1; i >= 0; i--) {
      days.push(
        <div key={`prev-${i}`} className={`${cellSize} flex items-center justify-center text-gray-300`}>
          {prevDays - i}
        </div>
      );
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isSelected = currentValue && isSameDay(date, currentValue);
      const isToday = isSameDay(date, today);
      const disabled = isDisabled(date);
      const highlighted = isDateInArray(date, highlightedDates);

      days.push(
        <button
          key={day}
          type="button"
          onClick={() => !disabled && handleDateClick(date)}
          disabled={disabled}
          className={`${cellSize} flex items-center justify-center rounded-full transition-colors ${
            isSelected
              ? 'bg-blue-600 text-white'
              : isToday
              ? 'bg-blue-100 text-blue-600'
              : highlighted
              ? 'bg-yellow-100'
              : 'hover:bg-gray-100'
          } ${disabled ? 'text-gray-300 cursor-not-allowed hover:bg-transparent' : ''}`}
        >
          {day}
        </button>
      );
    }

    // Next month's days
    const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;
    const remaining = totalCells - (offset + daysInMonth);
    for (let i = 1; i <= remaining; i++) {
      days.push(
        <div key={`next-${i}`} className={`${cellSize} flex items-center justify-center text-gray-300`}>
          {i}
        </div>
      );
    }

    return days;
  };

  const dayHeaders = firstDayOfWeek === 1
    ? [...DAYS_SHORT.slice(1), DAYS_SHORT[0]]
    : DAYS_SHORT;

  return (
    <div className={`inline-block bg-white rounded-lg border border-gray-200 p-3 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={handlePrevMonth}
          className="p-1 rounded hover:bg-gray-100 transition-colors"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className={`font-semibold text-gray-800 ${headerSize}`}>
          {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
        </span>
        <button
          type="button"
          onClick={handleNextMonth}
          className="p-1 rounded hover:bg-gray-100 transition-colors"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Day headers */}
      <div className={`grid ${showWeekNumbers ? 'grid-cols-8' : 'grid-cols-7'} mb-1`}>
        {showWeekNumbers && <div className={`${cellSize} flex items-center justify-center text-gray-400 font-medium`}>#</div>}
        {dayHeaders.map(day => (
          <div key={day} className={`${cellSize} flex items-center justify-center text-gray-500 font-medium`}>
            {day}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className={`grid ${showWeekNumbers ? 'grid-cols-8' : 'grid-cols-7'}`}>
        {renderDays()}
      </div>
    </div>
  );
};

export default Calendar;
