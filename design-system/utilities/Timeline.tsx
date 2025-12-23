/**
 * Timeline Component
 * Chronological timeline display
 */

import React from 'react';

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  date?: string;
  icon?: React.ReactNode;
  status?: 'completed' | 'current' | 'upcoming';
}

export interface TimelineProps {
  /** Timeline items */
  items: TimelineItem[];
  /** Orientation */
  orientation?: 'vertical' | 'horizontal';
  /** Align content */
  align?: 'left' | 'right' | 'alternate';
  /** Show connector lines */
  showConnector?: boolean;
  /** Custom className */
  className?: string;
}

const statusStyles = {
  completed: 'bg-green-500 border-green-500',
  current: 'bg-blue-500 border-blue-500 ring-4 ring-blue-100',
  upcoming: 'bg-gray-300 border-gray-300',
};

const statusTextStyles = {
  completed: 'text-gray-600',
  current: 'text-gray-900 font-medium',
  upcoming: 'text-gray-400',
};

export const Timeline: React.FC<TimelineProps> = ({
  items,
  orientation = 'vertical',
  align = 'left',
  showConnector = true,
  className = '',
}) => {
  if (orientation === 'horizontal') {
    return (
      <div className={`flex items-start ${className}`}>
        {items.map((item, index) => (
          <div key={item.id} className="flex-1 flex flex-col items-center">
            {/* Connector and dot */}
            <div className="flex items-center w-full">
              {index > 0 && showConnector && (
                <div className={`flex-1 h-0.5 ${item.status === 'upcoming' ? 'bg-gray-200' : 'bg-green-500'}`} />
              )}
              <div
                className={`w-4 h-4 rounded-full border-2 ${statusStyles[item.status || 'upcoming']} flex items-center justify-center`}
              >
                {item.icon && <span className="text-white text-xs">{item.icon}</span>}
              </div>
              {index < items.length - 1 && showConnector && (
                <div className={`flex-1 h-0.5 ${items[index + 1]?.status === 'upcoming' ? 'bg-gray-200' : 'bg-green-500'}`} />
              )}
            </div>
            {/* Content */}
            <div className="mt-2 text-center">
              <h4 className={`text-sm ${statusTextStyles[item.status || 'upcoming']}`}>{item.title}</h4>
              {item.date && <p className="text-xs text-gray-400 mt-0.5">{item.date}</p>}
              {item.description && <p className="text-xs text-gray-500 mt-1">{item.description}</p>}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {items.map((item, index) => (
        <div
          key={item.id}
          className={`flex ${align === 'right' ? 'flex-row-reverse' : ''} ${
            align === 'alternate' && index % 2 === 1 ? 'flex-row-reverse' : ''
          } gap-4 pb-8 last:pb-0`}
        >
          {/* Timeline line and dot */}
          <div className="flex flex-col items-center">
            <div
              className={`w-4 h-4 rounded-full border-2 ${statusStyles[item.status || 'upcoming']} flex items-center justify-center z-10`}
            >
              {item.icon && <span className="text-white text-xs">{item.icon}</span>}
            </div>
            {index < items.length - 1 && showConnector && (
              <div className="w-0.5 flex-1 bg-gray-200 mt-1" />
            )}
          </div>

          {/* Content */}
          <div className={`flex-1 ${align === 'right' || (align === 'alternate' && index % 2 === 1) ? 'text-right' : ''}`}>
            <h4 className={`text-sm ${statusTextStyles[item.status || 'upcoming']}`}>{item.title}</h4>
            {item.date && <p className="text-xs text-gray-400 mt-0.5">{item.date}</p>}
            {item.description && <p className="text-sm text-gray-500 mt-1">{item.description}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
