import { ChevronLeft, ChevronRight, FileText, ExternalLink, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useStyle } from './StyleProvider';

type Upload = {
  id: string;
  studentId: string;
  studentName: string;
  docType: string;
  thumbnail: string;
  time: string;
};

const mockUploads: Upload[] = [
  {
    id: '1',
    studentId: 's1',
    studentName: 'Aisha Khan',
    docType: 'Passport',
    thumbnail: 'https://images.unsplash.com/photo-1589395937658-0bb6bfaa2781?w=200',
    time: '5m ago',
  },
  {
    id: '2',
    studentId: 's2',
    studentName: 'Zara Qureshi',
    docType: 'Bank Statement',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=200',
    time: '12m ago',
  },
  {
    id: '3',
    studentId: 's3',
    studentName: 'Riya Sharma',
    docType: 'Transcript',
    thumbnail: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=200',
    time: '1h ago',
  },
  {
    id: '4',
    studentId: 's4',
    studentName: 'Omar Hassan',
    docType: 'LOR',
    thumbnail: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=200',
    time: '2h ago',
  },
];

type LatestUploadsFeedProps = {
  onOpenStudentVault: (studentId: string) => void;
};

export default function LatestUploadsFeed({ onOpenStudentVault }: LatestUploadsFeedProps) {
  const style = useStyle();
  const [scrollPosition, setScrollPosition] = useState(0);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className={`text-xl ${style.textPrimary}`}>Latest Uploads</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setScrollPosition(Math.max(0, scrollPosition - 300))}
            className={`p-2 ${style.borderRadius.button} ${style.bgTertiary} ${style.bgHover} transition-colors`}
            disabled={scrollPosition === 0}
          >
            <ChevronLeft className={`w-4 h-4 ${style.textSecondary}`} />
          </button>
          <button
            onClick={() => setScrollPosition(scrollPosition + 300)}
            className={`p-2 ${style.borderRadius.button} ${style.bgTertiary} ${style.bgHover} transition-colors`}
          >
            <ChevronRight className={`w-4 h-4 ${style.textSecondary}`} />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-4"
          animate={{ x: -scrollPosition }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {mockUploads.map((upload) => (
            <LatestUploadTile
              key={upload.id}
              upload={upload}
              onOpenStudentVault={onOpenStudentVault}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

type LatestUploadTileProps = {
  upload: Upload;
  onOpenStudentVault: (studentId: string) => void;
};

function LatestUploadTile({ upload, onOpenStudentVault }: LatestUploadTileProps) {
  const style = useStyle();
  
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`flex-shrink-0 w-80 ${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} overflow-hidden ${style.borderHover} transition-all group`}
    >
      <div className={`relative h-40 ${style.bgPrimary} overflow-hidden`}>
        <img
          src={upload.thumbnail}
          alt={upload.docType}
          className="w-full h-full object-cover opacity-60"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${style.bgSecondary.replace('bg-', 'from-')} to-transparent`} />
        <div className="absolute top-3 right-3">
          <button className={`p-2 ${style.borderRadius.button} ${style.bgSecondary}/80 opacity-0 group-hover:opacity-100 transition-all ${style.accentHover}`} style={{ backdropFilter: 'blur(4px)' }}>
            <Eye className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <FileText className={`w-4 h-4 ${style.textAccent}`} />
              <span className={style.textPrimary}>{upload.docType}</span>
            </div>
            <p className={`text-sm ${style.textSecondary}`}>{upload.studentName}</p>
          </div>
          <span className={`text-xs ${style.textMuted}`}>{upload.time}</span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onOpenStudentVault(upload.studentId)}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 ${style.borderRadius.button} ${style.accentPrimary} ${style.accentHover} ${style.accentText} text-sm transition-colors`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open Vault
          </button>
          <button className={`flex-1 px-3 py-2 ${style.borderRadius.button} ${style.bgPrimary} ${style.bgHover} ${style.textSecondary} text-sm transition-colors`}>
            Open Doc
          </button>
        </div>
      </div>
    </motion.div>
  );
}