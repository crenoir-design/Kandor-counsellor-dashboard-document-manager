/**
 * CommandPalette Component
 * 
 * A quick action command palette accessible via Cmd/Ctrl+K
 * Provides fast access to common actions and navigation
 */

import { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  FileUp, 
  Users, 
  Home, 
  Settings, 
  Moon, 
  Sun,
  Filter,
  Download,
  MessageSquare,
  Star,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Zap
} from 'lucide-react';
import { Dialog, DialogContent } from './ui/dialog';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { useStyle } from './StyleProvider';
import { useStyleContext } from './StyleProvider';
import { cn } from './ui/utils';

interface Command {
  id: string;
  title: string;
  description?: string;
  icon: React.ReactNode;
  category: string;
  keywords: string[];
  action: () => void;
  shortcut?: string;
}

interface CommandPaletteProps {
  onNavigateHome?: () => void;
  onOpenStudent?: (studentId: string) => void;
  onNewDocument?: () => void;
  onOpenFilters?: () => void;
}

export default function CommandPalette({
  onNavigateHome,
  onOpenStudent,
  onNewDocument,
  onOpenFilters,
}: CommandPaletteProps) {
  const style = useStyle();
  const { mode, setMode, effect, setEffect } = useStyleContext();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Define all commands
  const commands: Command[] = [
    // Navigation
    {
      id: 'nav-home',
      title: 'Go to Home',
      description: 'Navigate to the main dashboard',
      icon: <Home className="w-4 h-4" />,
      category: 'Navigation',
      keywords: ['home', 'dashboard', 'main', 'go'],
      action: () => {
        onNavigateHome?.();
        setIsOpen(false);
      },
      shortcut: 'g h'
    },
    
    // Actions
    {
      id: 'new-document',
      title: 'Upload New Document',
      description: 'Upload a new document for a student',
      icon: <FileUp className="w-4 h-4" />,
      category: 'Actions',
      keywords: ['upload', 'new', 'document', 'add', 'file'],
      action: () => {
        onNewDocument?.();
        setIsOpen(false);
      },
      shortcut: 'n'
    },
    {
      id: 'open-filters',
      title: 'Open Advanced Filters',
      description: 'Show advanced filtering options',
      icon: <Filter className="w-4 h-4" />,
      category: 'Actions',
      keywords: ['filter', 'search', 'find', 'sort'],
      action: () => {
        onOpenFilters?.();
        setIsOpen(false);
      },
      shortcut: 'f'
    },
    
    // Theme
    {
      id: 'theme-light',
      title: 'Switch to Light Mode',
      description: 'Use light color scheme',
      icon: <Sun className="w-4 h-4" />,
      category: 'Theme',
      keywords: ['light', 'theme', 'bright', 'day'],
      action: () => {
        setMode('light');
        setIsOpen(false);
      },
      shortcut: 't l'
    },
    {
      id: 'theme-dark',
      title: 'Switch to Dark Mode',
      description: 'Use dark color scheme',
      icon: <Moon className="w-4 h-4" />,
      category: 'Theme',
      keywords: ['dark', 'theme', 'night'],
      action: () => {
        setMode('dark');
        setIsOpen(false);
      },
      shortcut: 't d'
    },
    
    // Effects
    {
      id: 'effect-glass',
      title: 'Glass Effect',
      description: 'Frosted glass transparency',
      icon: <Zap className="w-4 h-4" />,
      category: 'Visual Effects',
      keywords: ['glass', 'effect', 'frosted', 'blur'],
      action: () => {
        setEffect('glass');
        setIsOpen(false);
      },
      shortcut: '2'
    },
    {
      id: 'effect-neomorphic',
      title: 'Neomorphic Effect',
      description: 'Soft 3D depth effects',
      icon: <Zap className="w-4 h-4" />,
      category: 'Visual Effects',
      keywords: ['neomorphic', 'effect', '3d', 'depth'],
      action: () => {
        setEffect('neomorphic');
        setIsOpen(false);
      },
      shortcut: '3'
    },
    {
      id: 'effect-flat',
      title: 'Flat Effect',
      description: 'Minimal flat design',
      icon: <Zap className="w-4 h-4" />,
      category: 'Visual Effects',
      keywords: ['flat', 'effect', 'minimal', 'simple'],
      action: () => {
        setEffect('flat');
        setIsOpen(false);
      },
      shortcut: '4'
    },
    {
      id: 'effect-gradient',
      title: 'Gradient Effect',
      description: 'Smooth color gradients',
      icon: <Zap className="w-4 h-4" />,
      category: 'Visual Effects',
      keywords: ['gradient', 'effect', 'color'],
      action: () => {
        setEffect('gradient');
        setIsOpen(false);
      },
      shortcut: '5'
    },
  ];

  // Filter commands based on search
  const filteredCommands = commands.filter(cmd => {
    const searchLower = search.toLowerCase();
    return (
      cmd.title.toLowerCase().includes(searchLower) ||
      cmd.description?.toLowerCase().includes(searchLower) ||
      cmd.keywords.some(kw => kw.toLowerCase().includes(searchLower)) ||
      cmd.category.toLowerCase().includes(searchLower)
    );
  });

  // Group commands by category
  const groupedCommands = filteredCommands.reduce((acc, cmd) => {
    if (!acc[cmd.category]) {
      acc[cmd.category] = [];
    }
    acc[cmd.category].push(cmd);
    return acc;
  }, {} as Record<string, Command[]>);

  // Handle keyboard shortcuts to open palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle navigation within palette
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < filteredCommands.length - 1 ? prev + 1 : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : filteredCommands.length - 1
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex]);

  // Reset selection when search changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 0);
      setSearch('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent 
        className={`
          ${style.bgSecondary} 
          border ${style.borderDefault} 
          ${style.shadow.modal}
          max-w-2xl
          p-0
          gap-0
        `}
        style={{ backdropFilter: style.backdropBlur }}
        hideCloseButton
      >
        {/* Search Input */}
        <div className={`flex items-center gap-3 px-4 py-3 border-b ${style.borderDefault}`}>
          <Search className={`w-5 h-5 ${style.textMuted}`} />
          <Input
            ref={inputRef}
            placeholder="Type a command or search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`
              flex-1 
              bg-transparent 
              border-0 
              ${style.textPrimary}
              placeholder:${style.textMuted}
              focus-visible:ring-0 
              focus-visible:ring-offset-0
            `}
          />
          <Badge className={`${style.bgTertiary} ${style.textMuted} text-xs`}>
            <kbd className="text-xs">Esc</kbd> to close
          </Badge>
        </div>

        {/* Commands List */}
        <ScrollArea className="max-h-[400px]" ref={listRef}>
          {Object.keys(groupedCommands).length === 0 ? (
            <div className={`py-12 text-center ${style.textMuted}`}>
              <Search className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No commands found</p>
            </div>
          ) : (
            <div className="p-2">
              {Object.entries(groupedCommands).map(([category, cmds], categoryIndex) => (
                <div key={category} className={categoryIndex > 0 ? 'mt-4' : ''}>
                  <div className={`px-3 py-2 text-xs ${style.textSecondary} uppercase tracking-wider`}>
                    {category}
                  </div>
                  <div className="space-y-1">
                    {cmds.map((cmd, cmdIndex) => {
                      // Calculate global index for selection
                      const globalIndex = Object.entries(groupedCommands)
                        .slice(0, categoryIndex)
                        .reduce((acc, [, c]) => acc + c.length, 0) + cmdIndex;
                      
                      const isSelected = globalIndex === selectedIndex;

                      return (
                        <button
                          key={cmd.id}
                          onClick={() => cmd.action()}
                          className={cn(
                            `w-full text-left px-3 py-2.5 ${style.borderRadius.button}`,
                            `flex items-center gap-3 transition-all`,
                            isSelected
                              ? `${style.bgTertiary} border border-purple-500`
                              : `hover:${style.bgTertiary.replace('bg-', '')} border border-transparent`
                          )}
                        >
                          <div className={`${style.textAccent}`}>
                            {cmd.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className={`text-sm ${style.textPrimary}`}>
                              {cmd.title}
                            </div>
                            {cmd.description && (
                              <div className={`text-xs ${style.textMuted} truncate`}>
                                {cmd.description}
                              </div>
                            )}
                          </div>
                          {cmd.shortcut && (
                            <div className="flex items-center gap-1">
                              {cmd.shortcut.split(' ').map((key, i) => (
                                <div key={i} className="flex items-center gap-1">
                                  {i > 0 && <span className={`text-xs ${style.textMuted}`}>→</span>}
                                  <kbd className={`
                                    px-2 py-0.5 
                                    ${style.bgPrimary} 
                                    border ${style.borderDefault}
                                    rounded 
                                    text-xs 
                                    ${style.textSecondary}
                                  `}>
                                    {key}
                                  </kbd>
                                </div>
                              ))}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {/* Footer */}
        <div className={`px-4 py-2 border-t ${style.borderDefault} ${style.bgTertiary} flex items-center justify-between`}>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <kbd className={`px-1.5 py-0.5 ${style.bgSecondary} border ${style.borderDefault} rounded text-xs`}>↑↓</kbd>
              <span className={style.textMuted}>Navigate</span>
            </div>
            <div className="flex items-center gap-1.5">
              <kbd className={`px-1.5 py-0.5 ${style.bgSecondary} border ${style.borderDefault} rounded text-xs`}>↵</kbd>
              <span className={style.textMuted}>Select</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span className={style.textMuted}>Press</span>
            <kbd className={`px-1.5 py-0.5 ${style.bgSecondary} border ${style.borderDefault} rounded text-xs`}>
              {navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'}+K
            </kbd>
            <span className={style.textMuted}>to open</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Hook to trigger command palette
 */
export function useCommandPalette(onOpen: () => void) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onOpen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpen]);
}
