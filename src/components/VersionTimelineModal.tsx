import { X, Clock, Download, CheckCircle, RotateCcw, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { Document } from '../types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { useStyle } from './StyleProvider';

type VersionTimelineModalProps = {
  document: Document;
  onClose: () => void;
};

const mockVersions = [
  {
    version: 3,
    uploader: 'Aisha Khan',
    timestamp: '2024-01-20 14:30',
    note: 'Updated with new passport photo page',
    isCurrent: true,
    thumbnail: 'https://images.unsplash.com/photo-1589395937658-0bb6bfaa2781?w=100',
  },
  {
    version: 2,
    uploader: 'Angel Noah',
    timestamp: '2024-01-15 10:22',
    note: 'Replaced due to signature mismatch',
    isCurrent: false,
    thumbnail: 'https://images.unsplash.com/photo-1589395937658-0bb6bfaa2781?w=100',
  },
  {
    version: 1,
    uploader: 'Aisha Khan',
    timestamp: '2024-01-10 16:45',
    note: 'Initial upload',
    isCurrent: false,
    thumbnail: 'https://images.unsplash.com/photo-1589395937658-0bb6bfaa2781?w=100',
  },
];

/**
 * VersionTimelineModal Component
 * 
 * Displays version history for a document with actions to compare, restore, and lock versions.
 * 
 * Props:
 * - document: Document object
 * - onClose: Callback to close the modal
 * 
 * Example usage:
 * <VersionTimelineModal
 *   document={{
 *     id: 'doc1',
 *     filename: 'passport.pdf',
 *     // ... other document props
 *   }}
 *   onClose={() => setShowModal(false)}
 * />
 */
export default function VersionTimelineModal({ document, onClose }: VersionTimelineModalProps) {
  const style = useStyle();
  const [showLockConfirm, setShowLockConfirm] = useState(false);
  const [lockReason, setLockReason] = useState('');

  const handleLockVersion = () => {
    toast.success('Version locked as final', {
      description: 'No further changes can be made to this document.',
      icon: <Lock className="w-4 h-4 text-yellow-400" />,
    });
    setShowLockConfirm(false);
    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className={`max-w-2xl ${style.bgSecondary} border ${style.borderDefault} ${style.textPrimary} ${style.shadow.modal} max-h-[80vh] overflow-hidden flex flex-col`} style={{ backdropFilter: style.backdropBlur }}>
        <DialogHeader>
          <DialogTitle className={`flex items-center justify-between ${style.textPrimary}`}>
            <span>Version History: {document.filename}</span>
            <button
              onClick={onClose}
              className={`p-1.5 ${style.borderRadius.button} ${style.bgHover} transition-colors`}
            >
              <X className={`w-5 h-5 ${style.textSecondary}`} />
            </button>
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto pr-2">
          <div className="relative">
            {/* Timeline Line */}
            <div className={`absolute left-8 top-0 bottom-0 w-0.5 ${style.borderDefault.replace('border-', 'bg-')}`} />

            <div className="space-y-6">
              {mockVersions.map((version, index) => (
                <motion.div
                  key={version.version}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-20"
                >
                  {/* Timeline Dot */}
                  <div
                    className={`absolute left-6 w-5 h-5 rounded-full border-4 ${
                      version.isCurrent
                        ? `${style.accentPrimary} border-${style.bgSecondary.replace('bg-', '')}`
                        : `${style.bgTertiary} border-${style.bgSecondary.replace('bg-', '')}`
                    }`}
                  />

                  <div
                    className={`p-4 ${style.borderRadius.card} border ${
                      version.isCurrent
                        ? `${style.accentPrimary}/10 border-[#573B76]/30`
                        : `${style.bgTertiary} ${style.borderDefault}`
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Thumbnail */}
                      <img
                        src={version.thumbnail}
                        alt={`Version ${version.version}`}
                        className={`w-16 h-20 object-cover rounded border ${style.borderDefault}`}
                      />

                      {/* Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={style.textPrimary}>Version {version.version}</span>
                          {version.isCurrent && (
                            <span className={`px-2 py-0.5 rounded ${style.accentPrimary}/20 ${style.textAccent} text-xs`}>
                              Current
                            </span>
                          )}
                        </div>
                        <p className={`text-sm ${style.textSecondary} mb-1`}>{version.uploader}</p>
                        <div className={`flex items-center gap-2 text-xs ${style.textMuted} mb-2`}>
                          <Clock className="w-3.5 h-3.5" />
                          <span>{version.timestamp}</span>
                        </div>
                        <p className={`text-sm ${style.textSecondary} mb-3`}>{version.note}</p>

                        {/* Actions */}
                        <div className="flex gap-2">
                          <button className={`flex items-center gap-1.5 px-3 py-1.5 ${style.borderRadius.button} ${style.bgTertiary} ${style.bgHover} text-sm ${style.textSecondary} transition-colors`}>
                            <Download className="w-3.5 h-3.5" />
                            Download
                          </button>
                          {!version.isCurrent && (
                            <>
                              <button className={`flex items-center gap-1.5 px-3 py-1.5 ${style.borderRadius.button} ${style.bgTertiary} ${style.bgHover} text-sm ${style.textSecondary} transition-colors`}>
                                Compare
                              </button>
                              <button className={`flex items-center gap-1.5 px-3 py-1.5 ${style.borderRadius.button} ${style.accentPrimary}/20 hover:${style.accentPrimary}/30 text-sm ${style.textAccent} transition-colors`}>
                                <RotateCcw className="w-3.5 h-3.5" />
                                Restore
                              </button>
                            </>
                          )}
                          {version.isCurrent && !document.isFinal && (
                            <button
                              onClick={() => setShowLockConfirm(true)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 ${style.borderRadius.button} bg-yellow-500/20 hover:bg-yellow-500/30 text-sm text-yellow-400 transition-colors`}
                            >
                              <Lock className="w-3.5 h-3.5" />
                              Mark as Final
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Lock Confirmation */}
        {showLockConfirm && (
          <div className={`mt-4 p-4 ${style.borderRadius.card} bg-amber-50 border border-amber-200/50 dark:bg-amber-900/20 dark:border-amber-700/30`}>
            <div className="flex items-start gap-3 mb-3">
              <Lock className="w-5 h-5 text-yellow-400 mt-0.5" />
              <div>
                <h4 className={`${style.textPrimary} mb-1`}>Lock Final Version</h4>
                <p className={`text-sm ${style.textSecondary} mb-3`}>
                  This will prevent any further changes. New uploads will create a new version series.
                </p>
                <input
                  type="text"
                  placeholder="Reason for locking (optional)"
                  value={lockReason}
                  onChange={(e) => setLockReason(e.target.value)}
                  className={`w-full ${style.bgTertiary} ${style.textPrimary} ${style.borderRadius.button} px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 mb-3 border ${style.borderDefault}`}
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleLockVersion}
                    className={`px-4 py-2 ${style.borderRadius.button} bg-yellow-500 hover:bg-yellow-600 text-black transition-colors`}
                  >
                    Confirm Lock
                  </button>
                  <button
                    onClick={() => setShowLockConfirm(false)}
                    className={`px-4 py-2 ${style.borderRadius.button} ${style.bgTertiary} ${style.bgHover} ${style.textSecondary} transition-colors`}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}