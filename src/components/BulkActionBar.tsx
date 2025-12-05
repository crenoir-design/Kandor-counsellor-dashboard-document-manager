import { X, CheckCircle, Download, Trash2, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import { useStyle } from './StyleProvider';

type BulkActionBarProps = {
  selectedCount: number;
  onClearSelection: () => void;
};

export default function BulkActionBar({ selectedCount, onClearSelection }: BulkActionBarProps) {
  const style = useStyle();
  
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      className={`sticky top-0 z-20 ${style.accentPrimary}/20 border-b border-[#573B76]/30 px-4 md:px-6 py-3 md:py-4`}
      style={{ backdropFilter: style.backdropBlur }}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={onClearSelection}
            className={`p-1.5 ${style.borderRadius.button} ${style.bgHover} transition-colors`}
          >
            <X className={`w-4 h-4 md:w-5 md:h-5 ${style.textSecondary}`} />
          </button>
          <span className={`${style.textPrimary} text-sm md:text-base`}>
            {selectedCount} document{selectedCount !== 1 ? 's' : ''} selected
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button className={`flex items-center gap-2 px-3 md:px-4 py-2 ${style.borderRadius.button} ${style.statusSuccess} hover:opacity-90 ${style.statusSuccessText} transition-colors text-xs md:text-sm`}>
            <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="hidden sm:inline">Approve</span>
            <span className="sm:hidden">Approve</span>
          </button>
          <button className={`flex items-center gap-2 px-3 md:px-4 py-2 ${style.borderRadius.button} ${style.bgTertiary} ${style.bgHover} ${style.textSecondary} transition-colors border ${style.borderDefault} text-xs md:text-sm`}>
            <Download className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="hidden lg:inline">Export</span>
          </button>
          <button className={`flex items-center gap-2 px-3 md:px-4 py-2 ${style.borderRadius.button} ${style.bgTertiary} ${style.bgHover} ${style.textSecondary} transition-colors border ${style.borderDefault} text-xs md:text-sm`}>
            <Upload className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="hidden xl:inline">Request Resubmission</span>
            <span className="xl:hidden hidden sm:inline">Resubmit</span>
          </button>
          <button className={`flex items-center gap-2 px-3 md:px-4 py-2 ${style.borderRadius.button} ${style.statusError}/20 hover:${style.statusError}/30 ${style.statusErrorText} transition-colors border border-red-500/30 text-xs md:text-sm`}>
            <Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="hidden sm:inline">Delete</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}