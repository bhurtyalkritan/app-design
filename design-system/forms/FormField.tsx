/**
 * FormField Component
 * Label + input + error wrapper
 */

import React from 'react';

export interface FormFieldProps {
  /** Field label */
  label?: string;
  /** Whether field is required */
  required?: boolean;
  /** Helper text */
  helperText?: string;
  /** Error message */
  error?: string;
  /** Form input element */
  children: React.ReactNode;
  /** Label position */
  labelPosition?: 'top' | 'left' | 'hidden';
  /** Field name for accessibility */
  htmlFor?: string;
  /** Custom className */
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  required = false,
  helperText,
  error,
  children,
  labelPosition = 'top',
  htmlFor,
  className = '',
}) => {
  const hasError = !!error;

  if (labelPosition === 'hidden') {
    return (
      <div className={className}>
        {children}
        {(helperText || error) && (
          <p className={`mt-1 text-sm ${hasError ? 'text-red-500' : 'text-gray-500'}`}>
            {error || helperText}
          </p>
        )}
      </div>
    );
  }

  if (labelPosition === 'left') {
    return (
      <div className={`flex items-start gap-4 ${className}`}>
        {label && (
          <label htmlFor={htmlFor} className="flex-shrink-0 w-32 pt-2 text-sm font-medium text-gray-700">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <div className="flex-1">
          {children}
          {(helperText || error) && (
            <p className={`mt-1 text-sm ${hasError ? 'text-red-500' : 'text-gray-500'}`}>
              {error || helperText}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      {label && (
        <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {children}
      {(helperText || error) && (
        <p className={`mt-1 text-sm ${hasError ? 'text-red-500' : 'text-gray-500'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
};

export default FormField;
