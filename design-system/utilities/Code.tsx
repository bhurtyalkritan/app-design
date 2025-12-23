/**
 * Code Component
 * Inline and block code display
 */

import React from 'react';

export interface CodeProps {
  /** Code content */
  children: React.ReactNode;
  /** Code variant */
  variant?: 'inline' | 'block';
  /** Language for syntax highlighting */
  language?: string;
  /** Show line numbers (block only) */
  showLineNumbers?: boolean;
  /** Enable copy button (block only) */
  copyable?: boolean;
  /** Custom className */
  className?: string;
}

export const Code: React.FC<CodeProps> = ({
  children,
  variant = 'inline',
  language,
  showLineNumbers = false,
  copyable = true,
  className = '',
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    if (typeof children === 'string') {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (variant === 'inline') {
    return (
      <code className={`inline px-1.5 py-0.5 text-sm font-mono bg-gray-100 text-pink-600 rounded ${className}`}>
        {children}
      </code>
    );
  }

  const lines = typeof children === 'string' ? children.split('\n') : [];

  return (
    <div className={`relative group ${className}`}>
      {language && (
        <div className="absolute top-2 left-3 text-xs text-gray-400 font-mono">{language}</div>
      )}
      
      {copyable && (
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 p-1.5 rounded bg-gray-700 text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
        >
          {copied ? (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          )}
        </button>
      )}

      <pre className={`bg-gray-900 text-gray-100 rounded-lg overflow-x-auto ${language ? 'pt-8' : 'pt-4'} pb-4 px-4`}>
        <code className="font-mono text-sm">
          {showLineNumbers ? (
            <table className="w-full">
              <tbody>
                {lines.map((line, index) => (
                  <tr key={index}>
                    <td className="select-none pr-4 text-gray-500 text-right w-8">{index + 1}</td>
                    <td className="whitespace-pre">{line}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            children
          )}
        </code>
      </pre>
    </div>
  );
};

export interface CodeBlockProps {
  /** Code string */
  code: string;
  /** Programming language */
  language?: string;
  /** Filename to display */
  filename?: string;
  /** Show line numbers */
  showLineNumbers?: boolean;
  /** Lines to highlight */
  highlightLines?: number[];
  /** Enable copy button */
  copyable?: boolean;
  /** Custom className */
  className?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'plaintext',
  filename,
  showLineNumbers = true,
  highlightLines = [],
  copyable = true,
  className = '',
}) => {
  const [copied, setCopied] = React.useState(false);
  const lines = code.split('\n');

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`rounded-lg overflow-hidden border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-3">
          {/* Mac-style dots */}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          {filename && (
            <span className="text-sm text-gray-400 font-mono">{filename}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 uppercase">{language}</span>
          {copyable && (
            <button
              onClick={handleCopy}
              className="p-1 rounded text-gray-400 hover:text-white transition-colors"
            >
              {copied ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Code content */}
      <pre className="bg-gray-900 text-gray-100 p-4 overflow-x-auto">
        <code className="font-mono text-sm">
          <table className="w-full">
            <tbody>
              {lines.map((line, index) => (
                <tr
                  key={index}
                  className={highlightLines.includes(index + 1) ? 'bg-yellow-500/20' : ''}
                >
                  {showLineNumbers && (
                    <td className="select-none pr-4 text-gray-500 text-right w-8 align-top">
                      {index + 1}
                    </td>
                  )}
                  <td className="whitespace-pre">{line}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </code>
      </pre>
    </div>
  );
};

export default Code;
