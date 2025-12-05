import { useState } from 'react';
import {
  FileText,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  Upload,
  AlertCircle,
  Lock,
  ExternalLink,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Document } from '../types';
import { Checkbox } from './ui/checkbox';
import StatusBadge from './StatusBadge';
import VersionTimelineModal from './VersionTimelineModal';
import DocumentViewer from './DocumentViewer';
import { useStyle } from './StyleProvider';

type DocumentRowProps = {
  document: Document;
  isSelected: boolean;
  onSelect: (selected: boolean) => void;
};

/**
 * DocumentRow Component
 * 
 * Displays a single document with status badges, version info, and actions.
 * 
 * Props:
 * - document: Document object with all metadata
 * - isSelected: Whether the document is currently selected
 * - onSelect: Callback when selection changes
 * 
 * Example usage:
 * <DocumentRow
 *   document={{
 *     id: 'doc1',
 *     filename: 'passport.pdf',
 *     type: 'passport',
 *     uploaderName: 'Aisha Khan',
 *     uploadedAt: '2024-01-15',
 *     size: '2.4 MB',
 *     versionNumber: 3,
 *     isFinal: false,
 *     validityStatus: 'expiring_soon',
 *     verificationStatus: 'verified',
 *     approvalStatus: 'approved',
 *     linkedUniversities: [{ id: 'u1', name: 'Harvard', required: true }]
 *   }}
 *   isSelected={false}
 *   onSelect={(selected) => console.log('Selected:', selected)}
 * />
 */
export default function DocumentRow({ document, isSelected, onSelect }: DocumentRowProps) {
  const style = useStyle();
  const [showVersionModal, setShowVersionModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const typeIcons: Record<string, any> = {
    passport: FileText,
    transcript: FileText,
    bank_statement: FileText,
    lor: FileText,
    sop: FileText,
  };

  const Icon = typeIcons[document.type] || FileText;

  return (
    <>
      <motion.div
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ x: 4 }}
        className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 px-4 py-4 ${style.borderRadius.card} border transition-all ${
          isSelected
            ? `${style.accentPrimary}/10 border-[#573B76]/50 ${style.shadow.hover}`
            : `${style.bgSecondary} ${style.borderDefault} ${style.borderHover}`
        }`}
      >
        {/* Left Accent Bar */}
        {isSelected && (
          <div className={`absolute left-0 top-0 bottom-0 w-1 ${style.accentPrimary.replace('bg-', 'bg-')} rounded-l-lg`} />
        )}

        <div className="flex items-start sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
          {/* Checkbox */}
          <Checkbox
            checked={isSelected}
            onCheckedChange={(checked) => onSelect(checked === true)}
            className={`border ${style.borderDefault} mt-1 sm:mt-0 flex-shrink-0`}
          />

          {/* Icon & File Info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className={`p-2 ${style.borderRadius.button} ${style.bgPrimary} flex-shrink-0`}>
              <Icon className={`w-5 h-5 ${style.textAccent}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className={`${style.textPrimary} truncate text-sm sm:text-base`}>{document.filename}</p>
                {document.isFinal && (
                  <Lock className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
                )}
              </div>
              <p className={`text-xs ${style.textSecondary} truncate`}>
                {document.uploaderName} • {document.size} • {document.uploadedAt}
              </p>
            </div>
          </div>
        </div>

        {/* Metadata Row - Wraps on mobile */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto sm:ml-auto">
          {/* Version & Universities */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowVersionModal(true)}
              className={`px-3 py-1 ${style.borderRadius.input} ${style.bgPrimary} hover:${style.accentPrimary}/20 ${style.textAccent} text-xs sm:text-sm transition-colors border ${style.borderDefault} hover:border-[#573B76]/30`}
            >
              v{document.versionNumber}
            </button>

            {document.linkedUniversities.length > 0 && (
              <div className="flex items-center gap-1">
                <ExternalLink className={`w-3.5 h-3.5 ${style.textMuted}`} />
                <span className={`text-xs ${style.textMuted}`}>
                  {document.linkedUniversities.length}
                </span>
              </div>
            )}
          </div>

          {/* Status Badges */}
          <div className="flex items-center gap-2 flex-wrap">
            {document.validityStatus !== 'none' && (
              <StatusBadge type="validity" status={document.validityStatus} />
            )}
            {document.verificationStatus !== 'none' && (
              <StatusBadge type="verification" status={document.verificationStatus} />
            )}
            {document.approvalStatus !== 'not_required' && (
              <StatusBadge type="approval" status={document.approvalStatus} />
            )}
          </div>

          {/* Action Buttons (Visible on Hover on desktop, always visible on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: isHovered || window.innerWidth < 640 ? 1 : 0, x: isHovered || window.innerWidth < 640 ? 0 : -10 }}
            className="flex items-center gap-2"
          >
            <button
              onClick={() => setShowPreviewModal(true)}
              className={`p-2 ${style.borderRadius.button} ${style.bgPrimary} hover:${style.accentPrimary}/20 ${style.textSecondary} hover:${style.textAccent} transition-colors`}
              title="Preview"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              className={`p-2 ${style.borderRadius.button} ${style.bgPrimary} hover:${style.accentPrimary}/20 ${style.textSecondary} hover:${style.textAccent} transition-colors`}
              title="Download"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              className={`p-2 ${style.borderRadius.button} ${style.bgPrimary} hover:${style.accentPrimary}/20 ${style.textSecondary} hover:${style.textAccent} transition-colors`}
              title="Replace"
            >
              <Upload className="w-4 h-4" />
            </button>
            {document.approvalStatus === 'pending' && (
              <button
                className={`p-2 ${style.borderRadius.button} ${style.statusSuccess}/20 hover:${style.statusSuccess}/30 ${style.statusSuccessText} transition-colors`}
                title="Approve"
              >
                <CheckCircle className="w-4 h-4" />
              </button>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Modals */}
      {showVersionModal && (
        <VersionTimelineModal
          document={document}
          onClose={() => setShowVersionModal(false)}
        />
      )}
      {showPreviewModal && (
        <DocumentViewer
          document={document}
          studentName={document.uploaderName}
          onClose={() => setShowPreviewModal(false)}
        />
      )}
    </>
  );
}