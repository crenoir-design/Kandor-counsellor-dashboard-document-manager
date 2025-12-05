/**
 * KeyboardShortcuts Component
 * 
 * Displays available keyboard shortcuts and handles global shortcuts.
 * Accessible via '?' key press.
 */

import { useEffect, useState } from 'react';
import { X, Keyboard, Command } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { useStyle } from './StyleProvider';
import { motion, AnimatePresence } from 'motion/react';

interface Shortcut {
  keys: string[];
  description: string;
  category: string;
}

const shortcuts: Shortcut[] = [
  // Navigation
  { keys: ['?'], description: 'Show keyboard shortcuts', category: 'Navigation' },
  { keys: ['g', 'h'], description: 'Go to home', category: 'Navigation' },
  { keys: ['Escape'], description: 'Close modal or go back', category: 'Navigation' },
  { keys: ['/'], description: 'Focus search bar', category: 'Navigation' },
  
  // Actions
  { keys: ['n'], description: 'New document upload', category: 'Actions' },
  { keys: ['a'], description: 'Approve document', category: 'Actions' },
  { keys: ['r'], description: 'Reject document', category: 'Actions' },
  { keys: ['m'], description: 'Message student', category: 'Actions' },
  { keys: ['d'], description: 'Download document', category: 'Actions' },
  
  // View Controls
  { keys: ['t', 'l'], description: 'Toggle light mode', category: 'View' },
  { keys: ['t', 'd'], description: 'Toggle dark mode', category: 'View' },
  { keys: ['1'], description: 'Default effect', category: 'View' },
  { keys: ['2'], description: 'Glass effect', category: 'View' },
  { keys: ['3'], description: 'Neomorphic effect', category: 'View' },
  { keys: ['4'], description: 'Flat effect', category: 'View' },
  { keys: ['5'], description: 'Gradient effect', category: 'View' },
  
  // Selection
  { keys: ['j'], description: 'Next item', category: 'Selection' },
  { keys: ['k'], description: 'Previous item', category: 'Selection' },
  { keys: ['Enter'], description: 'Open selected item', category: 'Selection' },
  { keys: ['Space'], description: 'Select/deselect item', category: 'Selection' },
  
  // Filters
  { keys: ['f'], description: 'Open filters', category: 'Filters' },
  { keys: ['c'], description: 'Clear all filters', category: 'Filters' },
  { keys: ['s', 'a'], description: 'Show all students', category: 'Filters' },
  { keys: ['s', 'f'], description: 'Show favorites only', category: 'Filters' },
];

export default function KeyboardShortcuts() {
  const style = useStyle();
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedKey, setHighlightedKey] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      // Show shortcuts dialog
      if (e.key === '?' && !e.shiftKey) {
        e.preventDefault();
        setIsOpen(true);
      }

      // Close on Escape
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }

      // Highlight pressed keys
      setHighlightedKey(e.key);
      setTimeout(() => setHighlightedKey(null), 300);
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen]);

  const categories = Array.from(new Set(shortcuts.map(s => s.category)));

  return (
    <>
      {/* Floating Help Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`
          fixed bottom-6 right-6 z-40
          ${style.bgSecondary}
          border ${style.borderDefault}
          ${style.shadow.modal}
          w-12 h-12 rounded-full
          flex items-center justify-center
          ${style.textPrimary}
          hover:border-purple-500
          transition-all
          group
        `}
        style={{ backdropFilter: style.backdropBlur }}
        title="Keyboard shortcuts (?)"
        aria-label="Show keyboard shortcuts"
      >
        <Keyboard className="w-5 h-5" />
        
        {/* Tooltip */}
        <div className={`
          absolute bottom-full right-0 mb-2
          ${style.bgSecondary}
          border ${style.borderDefault}
          ${style.borderRadius.button}
          px-3 py-1.5
          whitespace-nowrap
          text-xs
          opacity-0 group-hover:opacity-100
          pointer-events-none
          transition-opacity
        `}>
          Press <kbd className="px-1.5 py-0.5 bg-purple-600 text-white rounded">?</kbd> for shortcuts
        </div>
      </motion.button>

      {/* Shortcuts Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent 
          className={`
            ${style.bgSecondary} 
            border ${style.borderDefault} 
            ${style.shadow.modal}
            max-w-3xl
            max-h-[80vh]
          `}
          style={{ backdropFilter: style.backdropBlur }}
        >
          <DialogHeader>
            <DialogTitle className={`${style.textPrimary} flex items-center gap-3`}>
              <Keyboard className="w-6 h-6" />
              Keyboard Shortcuts
            </DialogTitle>
          </DialogHeader>

          <ScrollArea className="max-h-[60vh] pr-4">
            <div className="space-y-6">
              {categories.map(category => (
                <div key={category}>
                  <h3 className={`text-sm ${style.textSecondary} uppercase tracking-wider mb-3`}>
                    {category}
                  </h3>
                  <div className="space-y-2">
                    {shortcuts
                      .filter(s => s.category === category)
                      .map((shortcut, index) => (
                        <div
                          key={index}
                          className={`
                            flex items-center justify-between
                            p-3 rounded-lg
                            ${style.bgTertiary}
                            border ${style.borderDefault}
                            hover:border-purple-500
                            transition-all
                          `}
                        >
                          <span className={`text-sm ${style.textPrimary}`}>
                            {shortcut.description}
                          </span>
                          <div className="flex items-center gap-1">
                            {shortcut.keys.map((key, keyIndex) => (
                              <div key={keyIndex} className="flex items-center gap-1">
                                {keyIndex > 0 && (
                                  <span className={`text-xs ${style.textMuted}`}>then</span>
                                )}
                                <kbd
                                  className={`
                                    px-2.5 py-1.5
                                    ${highlightedKey === key ? 'bg-purple-600 text-white' : `${style.bgSecondary} ${style.textPrimary}`}
                                    border ${highlightedKey === key ? 'border-purple-400' : style.borderDefault}
                                    rounded
                                    text-xs
                                    min-w-[2rem]
                                    text-center
                                    transition-all
                                    shadow-sm
                                  `}
                                >
                                  {key}
                                </kbd>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Tip */}
            <div className={`mt-6 p-4 ${style.bgTertiary} border ${style.borderDefault} rounded-lg`}>
              <div className="flex items-start gap-3">
                <Command className={`w-5 h-5 ${style.textAccent} mt-0.5 shrink-0`} />
                <div>
                  <h4 className={`text-sm ${style.textPrimary} mb-1`}>Pro Tip</h4>
                  <p className={`text-xs ${style.textSecondary}`}>
                    Most shortcuts work on both the home page and student document overview. 
                    Shortcuts won't work when you're typing in an input field.
                  </p>
                </div>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Key Press Indicator */}
      <AnimatePresence>
        {highlightedKey && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className={`
              fixed bottom-24 right-6 z-50
              ${style.bgSecondary}
              border ${style.borderDefault}
              ${style.shadow.modal}
              px-6 py-4
              rounded-2xl
              pointer-events-none
            `}
            style={{ backdropFilter: style.backdropBlur }}
          >
            <kbd className={`
              px-4 py-2
              bg-purple-600 text-white
              border border-purple-400
              rounded-lg
              text-2xl
              shadow-lg
            `}>
              {highlightedKey}
            </kbd>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Hook for using keyboard shortcuts
 */
export function useKeyboardShortcut(
  keys: string[],
  callback: () => void,
  options: {
    enabled?: boolean;
    preventDefault?: boolean;
    ignoreInputs?: boolean;
  } = {}
) {
  const {
    enabled = true,
    preventDefault = true,
    ignoreInputs = true,
  } = options;

  useEffect(() => {
    if (!enabled) return;

    let keySequence: string[] = [];
    let sequenceTimeout: NodeJS.Timeout;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in input
      if (
        ignoreInputs &&
        (e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement)
      ) {
        return;
      }

      // Clear timeout
      clearTimeout(sequenceTimeout);

      // Add key to sequence
      keySequence.push(e.key.toLowerCase());

      // Check if sequence matches
      const sequenceMatches =
        keySequence.length === keys.length &&
        keySequence.every((key, index) => key === keys[index].toLowerCase());

      if (sequenceMatches) {
        if (preventDefault) {
          e.preventDefault();
        }
        callback();
        keySequence = [];
      } else if (keySequence.length >= keys.length) {
        // Reset if too long
        keySequence = [e.key.toLowerCase()];
      }

      // Reset sequence after 1 second
      sequenceTimeout = setTimeout(() => {
        keySequence = [];
      }, 1000);
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(sequenceTimeout);
    };
  }, [keys, callback, enabled, preventDefault, ignoreInputs]);
}
