/**
 * Accessibility Utilities
 * 
 * Provides helper functions for improved accessibility:
 * - Keyboard navigation helpers
 * - Focus management
 * - Screen reader announcements
 * - ARIA attribute generators
 */

/**
 * Trap focus within a modal or dialog
 */
export function trapFocus(element: HTMLElement) {
  const focusableElements = element.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );

  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable?.focus();
      }
    } else {
      // Tab
      if (document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable?.focus();
      }
    }
  };

  element.addEventListener('keydown', handleKeyDown);

  // Focus first element
  firstFocusable?.focus();

  // Return cleanup function
  return () => {
    element.removeEventListener('keydown', handleKeyDown);
  };
}

/**
 * Announce message to screen readers
 */
export function announceToScreenReader(message: string, priority: 'polite' | 'assertive' = 'polite') {
  const announcement = document.createElement('div');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', priority);
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;

  document.body.appendChild(announcement);

  // Remove after announcement
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
}

/**
 * Generate ARIA attributes for a combobox/autocomplete
 */
export function getComboboxAriaProps(options: {
  expanded: boolean;
  activeIndex?: number;
  totalOptions: number;
  controlsId: string;
}) {
  const { expanded, activeIndex, totalOptions, controlsId } = options;

  return {
    role: 'combobox',
    'aria-expanded': expanded,
    'aria-controls': controlsId,
    'aria-activedescendant': activeIndex !== undefined ? `${controlsId}-option-${activeIndex}` : undefined,
    'aria-autocomplete': 'list' as const,
    'aria-haspopup': 'listbox' as const,
  };
}

/**
 * Generate ARIA attributes for list options
 */
export function getOptionAriaProps(options: {
  index: number;
  selected: boolean;
  listId: string;
}) {
  const { index, selected, listId } = options;

  return {
    role: 'option',
    id: `${listId}-option-${index}`,
    'aria-selected': selected,
  };
}

/**
 * Check if element is visible to screen readers
 */
export function isVisibleToScreenReader(element: HTMLElement): boolean {
  return (
    element.getAttribute('aria-hidden') !== 'true' &&
    !element.hasAttribute('hidden') &&
    window.getComputedStyle(element).display !== 'none' &&
    window.getComputedStyle(element).visibility !== 'hidden'
  );
}

/**
 * Generate keyboard event handler for arrow key navigation
 */
export function createArrowKeyHandler(options: {
  items: HTMLElement[];
  currentIndex: number;
  onIndexChange: (newIndex: number) => void;
  loop?: boolean;
}) {
  const { items, currentIndex, onIndexChange, loop = true } = options;

  return (e: KeyboardEvent) => {
    const maxIndex = items.length - 1;
    let newIndex = currentIndex;

    switch (e.key) {
      case 'ArrowDown':
      case 'Down':
        e.preventDefault();
        newIndex = currentIndex < maxIndex ? currentIndex + 1 : loop ? 0 : maxIndex;
        break;

      case 'ArrowUp':
      case 'Up':
        e.preventDefault();
        newIndex = currentIndex > 0 ? currentIndex - 1 : loop ? maxIndex : 0;
        break;

      case 'Home':
        e.preventDefault();
        newIndex = 0;
        break;

      case 'End':
        e.preventDefault();
        newIndex = maxIndex;
        break;

      default:
        return;
    }

    onIndexChange(newIndex);
    items[newIndex]?.focus();
  };
}

/**
 * Format number for screen readers
 */
export function formatNumberForScreenReader(num: number): string {
  if (num === 0) return 'zero';
  if (num === 1) return 'one';
  return num.toLocaleString();
}

/**
 * Format date for screen readers
 */
export function formatDateForScreenReader(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Get appropriate ARIA label for action
 */
export function getActionAriaLabel(action: string, itemName: string): string {
  const labels: Record<string, string> = {
    delete: `Delete ${itemName}`,
    edit: `Edit ${itemName}`,
    view: `View ${itemName}`,
    download: `Download ${itemName}`,
    approve: `Approve ${itemName}`,
    reject: `Reject ${itemName}`,
    share: `Share ${itemName}`,
    favorite: `Add ${itemName} to favorites`,
    unfavorite: `Remove ${itemName} from favorites`,
  };

  return labels[action] || `${action} ${itemName}`;
}

/**
 * Manage focus restoration after modal close
 */
export class FocusManager {
  private previousActiveElement: HTMLElement | null = null;

  saveFocus() {
    this.previousActiveElement = document.activeElement as HTMLElement;
  }

  restoreFocus() {
    if (this.previousActiveElement && typeof this.previousActiveElement.focus === 'function') {
      this.previousActiveElement.focus();
    }
  }
}

/**
 * Generate skip link component props
 */
export function getSkipLinkProps(targetId: string) {
  return {
    href: `#${targetId}`,
    className: 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-purple-600 focus:text-white focus:rounded-lg',
    onClick: (e: React.MouseEvent) => {
      e.preventDefault();
      const target = document.getElementById(targetId);
      if (target) {
        target.focus();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
  };
}

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Check if user prefers high contrast
 */
export function prefersHighContrast(): boolean {
  return window.matchMedia('(prefers-contrast: high)').matches;
}

/**
 * Check if user prefers dark mode
 */
export function prefersDarkMode(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Generate unique ID for form elements
 */
let idCounter = 0;
export function generateId(prefix: string = 'id'): string {
  return `${prefix}-${++idCounter}`;
}

/**
 * Validate color contrast ratio (WCAG AA requires 4.5:1 for normal text)
 */
export function getContrastRatio(foreground: string, background: string): number {
  // Simple luminance calculation (would need more complex implementation for production)
  const getLuminance = (color: string): number => {
    // This is a simplified version - would need proper color parsing
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16) / 255;
    const g = parseInt(hex.substr(2, 2), 16) / 255;
    const b = parseInt(hex.substr(4, 2), 16) / 255;

    const [rs, gs, bs] = [r, g, b].map((c) => {
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const l1 = getLuminance(foreground);
  const l2 = getLuminance(background);

  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if contrast meets WCAG standards
 */
export function meetsContrastStandards(
  foreground: string,
  background: string,
  level: 'AA' | 'AAA' = 'AA',
  largeText: boolean = false
): boolean {
  const ratio = getContrastRatio(foreground, background);
  
  if (level === 'AAA') {
    return largeText ? ratio >= 4.5 : ratio >= 7;
  }
  
  // AA level
  return largeText ? ratio >= 3 : ratio >= 4.5;
}
