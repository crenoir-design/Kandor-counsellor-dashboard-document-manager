/**
 * ApprovalCelebration Component
 * 
 * A small, non-threatening celebration UI that appears when a document is approved.
 * Shows a brief animation with a checkmark and confetti effect.
 */

import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useEffect } from 'react';

interface ApprovalCelebrationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  documentName?: string;
}

export function ApprovalCelebration({ open, onOpenChange, documentName }: ApprovalCelebrationProps) {
  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        onOpenChange(false);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [open, onOpenChange]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -10 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-8 right-8 z-50 pointer-events-none"
        >
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900 border-2 border-emerald-300 dark:border-emerald-700 rounded-2xl shadow-xl shadow-emerald-200/50 dark:shadow-emerald-900/50 p-4 flex items-center gap-3 min-w-[320px]">
            {/* Animated Check Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
              className="w-12 h-12 bg-emerald-500 dark:bg-emerald-600 rounded-full flex items-center justify-center shrink-0"
            >
              <CheckCircle2 className="w-7 h-7 text-white" />
            </motion.div>

            {/* Text Content */}
            <div className="flex-1">
              <motion.h3
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="text-sm font-semibold text-emerald-900 dark:text-emerald-100"
              >
                Document Approved!
              </motion.h3>
              {documentName && (
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.3 }}
                  className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5 truncate"
                >
                  {documentName}
                </motion.p>
              )}
            </div>

            {/* Sparkle Icon */}
            <motion.div
              animate={{ 
                rotate: [0, 15, -15, 0],
                scale: [1, 1.1, 0.9, 1]
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="shrink-0"
            >
              <Sparkles className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
            </motion.div>

            {/* Confetti particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 1, 
                  scale: 0,
                  x: 0,
                  y: 0
                }}
                animate={{ 
                  opacity: 0, 
                  scale: 1,
                  x: Math.cos((i * 60) * Math.PI / 180) * 60,
                  y: Math.sin((i * 60) * Math.PI / 180) * 60
                }}
                transition={{ 
                  duration: 0.8,
                  delay: 0.2,
                  ease: 'easeOut'
                }}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  backgroundColor: i % 2 === 0 ? '#10b981' : '#fbbf24',
                  left: '50%',
                  top: '50%'
                }}
              />
            ))}
          </div>

          {/* Progress bar */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 2.5, ease: 'linear' }}
            className="h-1 bg-emerald-400 dark:bg-emerald-600 rounded-full mt-2 origin-left"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}