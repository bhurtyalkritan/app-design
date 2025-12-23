'use client';

import { useCallback, useEffect } from 'react';

export interface KeyboardShortcut {
  /** Key code (e.g., 'Escape', 'f', 'g', 'Delete') */
  key: string;
  /** Require Ctrl/Cmd modifier */
  ctrlOrCmd?: boolean;
  /** Require Shift modifier */
  shift?: boolean;
  /** Require Alt modifier */
  alt?: boolean;
  /** Handler function */
  handler: () => void;
  /** Only trigger when not in text input */
  ignoreWhenTyping?: boolean;
  /** Description for documentation */
  description?: string;
}

export interface UseCanvasKeyboardOptions {
  /** Whether keyboard shortcuts are disabled */
  disabled?: boolean;
  /** Keyboard shortcuts to register */
  shortcuts: KeyboardShortcut[];
}

/**
 * Check if user is currently typing in an input field
 */
function isTyping(): boolean {
  const activeElement = document.activeElement;
  if (!activeElement) return false;

  return (
    activeElement.tagName === 'INPUT' ||
    activeElement.tagName === 'TEXTAREA' ||
    activeElement.getAttribute('contenteditable') === 'true'
  );
}

/**
 * Reusable hook for canvas keyboard shortcuts
 * Handles key combinations with modifiers and typing detection
 */
export function useCanvasKeyboard({
  disabled = false,
  shortcuts,
}: UseCanvasKeyboardOptions): void {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (disabled) return;

      for (const shortcut of shortcuts) {
        // Skip if should ignore when typing
        if (shortcut.ignoreWhenTyping && isTyping()) continue;

        // Check key match (case-insensitive for letters)
        const keyMatches =
          e.key.toLowerCase() === shortcut.key.toLowerCase() ||
          e.code === `Key${shortcut.key.toUpperCase()}`;

        if (!keyMatches) continue;

        // Check modifiers
        const ctrlOrCmdRequired = shortcut.ctrlOrCmd ?? false;
        const ctrlOrCmdPressed = e.ctrlKey || e.metaKey;
        if (ctrlOrCmdRequired !== ctrlOrCmdPressed) continue;

        const shiftRequired = shortcut.shift ?? false;
        if (shiftRequired !== e.shiftKey) continue;

        const altRequired = shortcut.alt ?? false;
        if (altRequired !== e.altKey) continue;

        // All conditions met - trigger handler
        e.preventDefault();
        shortcut.handler();
        return;
      }
    },
    [disabled, shortcuts]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
}
