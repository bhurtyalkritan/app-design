'use client';

import React, { useState } from 'react';
import { ComponentExample } from './types';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface ComponentCardProps {
  component: ComponentExample;
}

export function ComponentCard({ component }: ComponentCardProps) {
  const [view, setView] = useState<'preview' | 'code'>('preview');
  const PreviewComponent = component.preview;

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-gray-300 transition-colors shadow-sm">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-black">{component.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{component.description}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setView('preview')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
              view === 'preview'
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Preview
          </button>
          <button
            onClick={() => setView('code')}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
              view === 'code'
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Code
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {view === 'preview' ? (
          <div className="min-h-[200px] flex items-center justify-center bg-gray-50 rounded-lg p-8 border border-gray-100">
            <PreviewComponent {...component.props} />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Import statement */}
            <div>
              <div className="text-xs text-gray-600 mb-2 font-semibold">Import:</div>
              <SyntaxHighlighter
                language="typescript"
                style={vscDarkPlus}
                customStyle={{
                  margin: 0,
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  border: '1px solid #e5e7eb',
                }}
              >
                {component.importPath}
              </SyntaxHighlighter>
            </div>
            
            {/* Usage code */}
            <div>
              <div className="text-xs text-gray-600 mb-2 font-semibold">Usage:</div>
              <SyntaxHighlighter
                language="tsx"
                style={vscDarkPlus}
                customStyle={{
                  margin: 0,
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  border: '1px solid #e5e7eb',
                }}
              >
                {component.code}
              </SyntaxHighlighter>
            </div>
          </div>
        )}
      </div>

      {/* Footer with category badge */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
          {component.category}
        </span>
      </div>
    </div>
  );
}
