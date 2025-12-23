'use client';

import React, { useRef } from 'react';
import {
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Image as ImageIcon,
  Code,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface PropertyTextareaProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  helperText?: string;
  showToolbar?: boolean;
  disabled?: boolean;
}

export function PropertyTextarea({
  label,
  value,
  onChange,
  rows = 4,
  placeholder,
  helperText,
  showToolbar = false,
  disabled = false,
}: PropertyTextareaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertAtCursor = (before: string, after: string = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = value;
    const selectedText = text.substring(start, end);
    const newText = text.substring(0, start) + before + selectedText + after + text.substring(end);
    onChange(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, end + before.length);
    }, 0);
  };

  return (
    <div>
      {label && (
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
          {label}
        </label>
      )}
      {showToolbar && (
        <div className="flex items-center gap-1 p-1.5 border border-b-0 border-slate-200 dark:border-slate-600 rounded-t-lg bg-slate-50 dark:bg-slate-700">
          <button
            onClick={() => insertAtCursor('**', '**')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Bold"
            type="button"
          >
            <Bold size={14} />
          </button>
          <button
            onClick={() => insertAtCursor('*', '*')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Italic"
            type="button"
          >
            <Italic size={14} />
          </button>
          <button
            onClick={() => insertAtCursor('~~', '~~')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Strikethrough"
            type="button"
          >
            <Strikethrough size={14} />
          </button>
          <div className="w-px h-4 bg-slate-300 dark:bg-slate-600 mx-1" />
          <button
            onClick={() => insertAtCursor('# ')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Heading 1"
            type="button"
          >
            <Heading1 size={14} />
          </button>
          <button
            onClick={() => insertAtCursor('## ')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Heading 2"
            type="button"
          >
            <Heading2 size={14} />
          </button>
          <button
            onClick={() => insertAtCursor('### ')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Heading 3"
            type="button"
          >
            <Heading3 size={14} />
          </button>
          <div className="w-px h-4 bg-slate-300 dark:bg-slate-600 mx-1" />
          <button
            onClick={() => insertAtCursor('- ')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Bullet List"
            type="button"
          >
            <List size={14} />
          </button>
          <button
            onClick={() => insertAtCursor('1. ')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Numbered List"
            type="button"
          >
            <ListOrdered size={14} />
          </button>
          <button
            onClick={() => insertAtCursor('> ')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Quote"
            type="button"
          >
            <Quote size={14} />
          </button>
          <div className="w-px h-4 bg-slate-300 dark:bg-slate-600 mx-1" />
          <button
            onClick={() => insertAtCursor('[', '](url)')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Link"
            type="button"
          >
            <LinkIcon size={14} />
          </button>
          <button
            onClick={() => insertAtCursor('![alt](', ')')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Image"
            type="button"
          >
            <ImageIcon size={14} />
          </button>
          <button
            onClick={() => insertAtCursor('```\n', '\n```')}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            title="Code Block"
            type="button"
          >
            <Code size={14} />
          </button>
        </div>
      )}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        disabled={disabled}
        className={cn(
          "w-full px-3 py-2 text-sm border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono disabled:opacity-50 disabled:cursor-not-allowed",
          showToolbar ? 'rounded-b-lg rounded-t-none' : 'rounded-lg'
        )}
      />
      {helperText && (
        <p className="mt-1 text-xs text-slate-400">{helperText}</p>
      )}
    </div>
  );
}
