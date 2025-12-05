/**
 * RejectionModal Component
 * 
 * Modal that appears when rejecting a document, allowing the counselor
 * to enter feedback and send a message to the student.
 */

import { useState } from 'react';
import { X, Send, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { useStyle } from './StyleProvider';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface RejectionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (reason: string, message: string) => void;
  documentName?: string;
  studentName?: string;
}

export function RejectionModal({ 
  open, 
  onOpenChange, 
  onConfirm, 
  documentName = 'Document', 
  studentName = 'Student'
}: RejectionModalProps) {
  const style = useStyle();
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');
  const [selectedReason, setSelectedReason] = useState<string>('');

  const commonReasons = [
    'Document is unclear or illegible',
    'Missing required information',
    'Document has expired',
    'Incorrect document type',
    'Needs additional signatures',
    'Format not accepted',
    'Other (specify below)'
  ];

  const handleConfirm = () => {
    if (!reason && !selectedReason) {
      toast.error('Please select or enter a reason for rejection');
      return;
    }
    
    const finalReason = selectedReason === 'Other (specify below)' ? reason : selectedReason || reason;
    onConfirm(finalReason, message);
    
    // Reset form
    setReason('');
    setMessage('');
    setSelectedReason('');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={() => onOpenChange(false)}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div 
              className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} ${style.shadow.modal} w-full max-w-2xl pointer-events-auto`}
              style={{ backdropFilter: style.backdropBlur }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className={`px-6 py-4 border-b ${style.borderDefault} flex items-center justify-between bg-gradient-to-br from-rose-50/50 to-orange-50/50 dark:from-rose-950/20 dark:to-orange-950/20`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${style.borderRadius.card} bg-rose-500 flex items-center justify-center`}>
                    <AlertCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className={`text-lg ${style.textPrimary}`}>Reject Document</h2>
                    <p className={`text-xs ${style.textSecondary} mt-0.5`}>
                      Provide feedback to {studentName}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onOpenChange(false)}
                  className={`${style.textSecondary} hover:${style.textPrimary} transition-colors`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="px-6 py-6 space-y-5">
                {/* Document Info */}
                <div className={`${style.bgTertiary} ${style.borderRadius.card} p-4 border ${style.borderDefault}`}>
                  <p className={`text-xs ${style.textSecondary} uppercase tracking-wider mb-1`}>
                    Document
                  </p>
                  <p className={`text-sm ${style.textPrimary} truncate`}>
                    {documentName}
                  </p>
                </div>

                {/* Reason Selection */}
                <div>
                  <label className={`block text-sm ${style.textPrimary} mb-3`}>
                    Reason for Rejection <span className="text-rose-500">*</span>
                  </label>
                  <div className="space-y-2">
                    {commonReasons.map((reasonOption) => (
                      <button
                        key={reasonOption}
                        onClick={() => setSelectedReason(reasonOption)}
                        className={`w-full text-left px-4 py-3 ${style.borderRadius.button} border transition-all ${
                          selectedReason === reasonOption
                            ? `${style.borderDefault} bg-rose-50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-700`
                            : `${style.borderDefault} ${style.bgTertiary} hover:border-rose-200 dark:hover:border-rose-800`
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            selectedReason === reasonOption
                              ? 'border-rose-500 bg-rose-500'
                              : 'border-gray-300 dark:border-gray-600'
                          }`}>
                            {selectedReason === reasonOption && (
                              <div className="w-2 h-2 bg-white rounded-full" />
                            )}
                          </div>
                          <span className={`text-sm ${style.textPrimary}`}>
                            {reasonOption}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Custom Reason Input */}
                  {selectedReason === 'Other (specify below)' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3"
                    >
                      <input
                        type="text"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Enter specific reason..."
                        className={`w-full px-4 py-2.5 ${style.bgTertiary} border ${style.borderDefault} ${style.borderRadius.input} ${style.textPrimary} placeholder:${style.textMuted} focus:outline-none focus:border-rose-400 dark:focus:border-rose-600 transition-colors`}
                      />
                    </motion.div>
                  )}
                </div>

                {/* Message to Student */}
                <div>
                  <label className={`block text-sm ${style.textPrimary} mb-2`}>
                    Message to Student (Optional)
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`Hi ${studentName},\n\nI've reviewed your document and need you to make some changes before I can approve it..`}
                    rows={5}
                    className={`w-full px-4 py-3 ${style.bgTertiary} border ${style.borderDefault} ${style.borderRadius.card} ${style.textPrimary} placeholder:${style.textMuted} focus:outline-none focus:border-rose-400 dark:focus:border-rose-600 transition-colors resize-none`}
                  />
                  <p className={`text-xs ${style.textMuted} mt-2`}>
                    This message will be sent to the student along with the rejection notice.
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className={`px-6 py-4 border-t ${style.borderDefault} flex items-center justify-end gap-3 bg-gradient-to-br from-gray-50/50 to-gray-100/50 dark:from-gray-900/20 dark:to-gray-800/20`}>
                <Button
                  size="lg"
                  variant="ghost"
                  onClick={() => onOpenChange(false)}
                  className={`${style.textSecondary} hover:${style.textPrimary} border ${style.borderDefault}`}
                >
                  Cancel
                </Button>
                <Button
                  size="lg"
                  onClick={handleConfirm}
                  className={`${style.statusError} ${style.statusErrorText} hover:opacity-90 transition-opacity`}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Rejection
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}