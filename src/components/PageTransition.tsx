/**
 * PageTransition Component
 * 
 * Provides smooth transitions between different views and pages.
 * Includes loading states, skeleton loaders, and animated transitions.
 */

import { motion, AnimatePresence } from 'motion/react';
import { Loader2 } from 'lucide-react';
import { useStyle } from './StyleProvider';

interface PageTransitionProps {
  children: React.ReactNode;
  loading?: boolean;
  className?: string;
  delay?: number;
}

export function PageTransition({ 
  children, 
  loading = false, 
  className = '',
  delay = 0 
}: PageTransitionProps) {
  const style = useStyle();

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`flex items-center justify-center min-h-[400px] ${className}`}
      >
        <div className="text-center">
          <Loader2 className={`w-12 h-12 ${style.textAccent} animate-spin mx-auto mb-4`} />
          <p className={`text-sm ${style.textSecondary}`}>Loading...</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        duration: 0.3,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Skeleton loader for cards
 */
interface SkeletonProps {
  count?: number;
  type?: 'card' | 'list' | 'stat';
}

export function Skeleton({ count = 1, type = 'card' }: SkeletonProps) {
  const style = useStyle();

  const renderSkeleton = () => {
    if (type === 'card') {
      return (
        <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 space-y-4 animate-pulse`}>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 ${style.bgPrimary} rounded-full`} />
            <div className="flex-1 space-y-2">
              <div className={`h-4 ${style.bgPrimary} rounded w-3/4`} />
              <div className={`h-3 ${style.bgPrimary} rounded w-1/2`} />
            </div>
          </div>
          <div className="space-y-2">
            <div className={`h-3 ${style.bgPrimary} rounded`} />
            <div className={`h-3 ${style.bgPrimary} rounded w-5/6`} />
          </div>
        </div>
      );
    }

    if (type === 'stat') {
      return (
        <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-6 animate-pulse`}>
          <div className="space-y-4">
            <div className={`w-12 h-12 ${style.bgPrimary} ${style.borderRadius.button}`} />
            <div className="space-y-2">
              <div className={`h-3 ${style.bgPrimary} rounded w-1/2`} />
              <div className={`h-8 ${style.bgPrimary} rounded w-3/4`} />
            </div>
          </div>
        </div>
      );
    }

    // List type
    return (
      <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} p-4 animate-pulse`}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 ${style.bgPrimary} rounded-full`} />
          <div className="flex-1 space-y-2">
            <div className={`h-4 ${style.bgPrimary} rounded w-2/3`} />
            <div className={`h-3 ${style.bgPrimary} rounded w-1/2`} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i}>{renderSkeleton()}</div>
      ))}
    </div>
  );
}

/**
 * Fade in container for staggered animations
 */
interface FadeInContainerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export function FadeInContainer({ 
  children, 
  className = '',
  stagger = 0.1 
}: FadeInContainerProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual fade in item
 */
interface FadeInItemProps {
  children: React.ReactNode;
  className?: string;
}

export function FadeInItem({ children, className = '' }: FadeInItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: {
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Slide in from side animation
 */
interface SlideInProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  className?: string;
}

export function SlideIn({ 
  children, 
  direction = 'left',
  className = '' 
}: SlideInProps) {
  const getInitial = () => {
    switch (direction) {
      case 'left': return { x: -100, opacity: 0 };
      case 'right': return { x: 100, opacity: 0 };
      case 'up': return { y: -100, opacity: 0 };
      case 'down': return { y: 100, opacity: 0 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      animate={{ x: 0, y: 0, opacity: 1 }}
      exit={getInitial()}
      transition={{ 
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scale in animation for modals and dialogs
 */
interface ScaleInProps {
  children: React.ReactNode;
  className?: string;
}

export function ScaleIn({ children, className = '' }: ScaleInProps) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ 
        duration: 0.2,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Hover card with enhanced effects
 */
interface HoverCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export function HoverCard({ 
  children, 
  className = '',
  onClick,
  disabled = false
}: HoverCardProps) {
  const style = useStyle();

  return (
    <motion.div
      whileHover={!disabled ? { 
        y: -4,
        transition: { duration: 0.2 }
      } : {}}
      whileTap={!disabled ? { 
        scale: 0.98,
        transition: { duration: 0.1 }
      } : {}}
      onClick={onClick}
      className={`
        ${className}
        transition-all duration-200
        ${!disabled && onClick ? 'cursor-pointer' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      {children}
    </motion.div>
  );
}
