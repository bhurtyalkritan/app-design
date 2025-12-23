/**
 * TimePicker Component
 * Time selection input
 */

import React, { useState, useRef, useEffect } from 'react';

export interface TimePickerProps {
  /** Selected time (HH:mm or HH:mm:ss) */
  value?: string;
  /** Default value */
  defaultValue?: string;
  /** Change handler */
  onChange?: (time: string | null) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Show seconds */
  showSeconds?: boolean;
  /** 12 or 24 hour format */
  format?: '12' | '24';
  /** Minute step */
  minuteStep?: 1 | 5 | 10 | 15 | 30;
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether input is clearable */
  clearable?: boolean;
  /** Label text */
  label?: string;
  /** Error message */
  error?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: 'h-8 text-sm px-2',
  md: 'h-10 text-base px-3',
  lg: 'h-12 text-lg px-4',
};

export const TimePicker: React.FC<TimePickerProps> = ({
  value,
  defaultValue = '',
  onChange,
  placeholder = 'Select time',
  showSeconds = false,
  format = '24',
  minuteStep = 1,
  disabled = false,
  clearable = true,
  label,
  error,
  size = 'md',
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentValue = value !== undefined ? value : internalValue;

  const parseTime = (timeStr: string) => {
    const [hours, minutes, seconds] = timeStr.split(':').map(Number);
    return { hours: hours || 0, minutes: minutes || 0, seconds: seconds || 0 };
  };

  const formatTime = (hours: number, minutes: number, seconds: number) => {
    let displayHours = hours;
    let period = '';

    if (format === '12') {
      period = hours >= 12 ? ' PM' : ' AM';
      displayHours = hours % 12 || 12;
    }

    const parts = [
      String(displayHours).padStart(2, '0'),
      String(minutes).padStart(2, '0'),
    ];

    if (showSeconds) {
      parts.push(String(seconds).padStart(2, '0'));
    }

    return parts.join(':') + period;
  };

  const handleTimeChange = (type: 'hours' | 'minutes' | 'seconds', val: number) => {
    const current = parseTime(currentValue);
    current[type] = val;
    
    const newValue = showSeconds
      ? `${String(current.hours).padStart(2, '0')}:${String(current.minutes).padStart(2, '0')}:${String(current.seconds).padStart(2, '0')}`
      : `${String(current.hours).padStart(2, '0')}:${String(current.minutes).padStart(2, '0')}`;

    if (value === undefined) setInternalValue(newValue);
    onChange?.(newValue);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (value === undefined) setInternalValue('');
    onChange?.(null);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const current = parseTime(currentValue);
  const hours = Array.from({ length: format === '12' ? 12 : 24 }, (_, i) => format === '12' ? i + 1 : i);
  const minutes = Array.from({ length: 60 / minuteStep }, (_, i) => i * minuteStep);
  const seconds = Array.from({ length: 60 }, (_, i) => i);

  const displayValue = currentValue
    ? formatTime(current.hours, current.minutes, current.seconds)
    : '';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      
      <div
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`flex items-center ${sizeMap[size]} border rounded-lg bg-white cursor-pointer ${
          error ? 'border-red-500' : 'border-gray-300 focus-within:border-blue-500'
        } ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}`}
      >
        <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className={`flex-1 ${displayValue ? 'text-gray-900' : 'text-gray-400'}`}>
          {displayValue || placeholder}
        </span>
        {clearable && currentValue && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-3">
          <div className="flex gap-2">
            {/* Hours */}
            <div className="w-16">
              <label className="block text-xs text-gray-500 mb-1 text-center">Hours</label>
              <div className="h-40 overflow-y-auto">
                {hours.map(h => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => handleTimeChange('hours', format === '12' && current.hours >= 12 ? (h % 12) + 12 : h % (format === '12' ? 12 : 24))}
                    className={`w-full py-1 text-center rounded hover:bg-gray-100 ${
                      (format === '12' ? (current.hours % 12 || 12) : current.hours) === h ? 'bg-blue-100 text-blue-600' : ''
                    }`}
                  >
                    {String(h).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>

            {/* Minutes */}
            <div className="w-16">
              <label className="block text-xs text-gray-500 mb-1 text-center">Min</label>
              <div className="h-40 overflow-y-auto">
                {minutes.map(m => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleTimeChange('minutes', m)}
                    className={`w-full py-1 text-center rounded hover:bg-gray-100 ${
                      current.minutes === m ? 'bg-blue-100 text-blue-600' : ''
                    }`}
                  >
                    {String(m).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>

            {/* Seconds */}
            {showSeconds && (
              <div className="w-16">
                <label className="block text-xs text-gray-500 mb-1 text-center">Sec</label>
                <div className="h-40 overflow-y-auto">
                  {seconds.map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleTimeChange('seconds', s)}
                      className={`w-full py-1 text-center rounded hover:bg-gray-100 ${
                        current.seconds === s ? 'bg-blue-100 text-blue-600' : ''
                      }`}
                    >
                      {String(s).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* AM/PM */}
            {format === '12' && (
              <div className="w-14">
                <label className="block text-xs text-gray-500 mb-1 text-center">&nbsp;</label>
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => handleTimeChange('hours', current.hours % 12)}
                    className={`w-full py-2 text-center rounded hover:bg-gray-100 ${
                      current.hours < 12 ? 'bg-blue-100 text-blue-600' : ''
                    }`}
                  >
                    AM
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTimeChange('hours', (current.hours % 12) + 12)}
                    className={`w-full py-2 text-center rounded hover:bg-gray-100 ${
                      current.hours >= 12 ? 'bg-blue-100 text-blue-600' : ''
                    }`}
                  >
                    PM
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default TimePicker;
