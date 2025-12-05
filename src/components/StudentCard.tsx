import { Star, MessageSquare, ExternalLink, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Student } from '../App';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { useState } from 'react';
import { useStyle } from './StyleProvider';
import { CursorEffects } from './CursorEffects';
import { useCursorEffects } from './CursorEffectsProvider';

type StudentCardProps = {
  student: Student;
  onOpenVault: () => void;
};

/**
 * StudentCard Component
 * 
 * Displays a student's progress summary with completion status and quick actions.
 * 
 * Props:
 * - student: Student object containing name, grade, progress, readiness, etc.
 * - onOpenVault: Callback when "Open Vault" is clicked
 * 
 * Example usage:
 * <StudentCard
 *   student={{
 *     id: 's1',
 *     name: 'Aisha Khan',
 *     photo: 'https://...',
 *     grade: 'Grade 12',
 *     lastActive: '6h ago',
 *     completionProgress: 93,
 *     readiness: 93,
 *     status: 'on_track',
 *     nextCriticalDoc: '1 LOR pending approval',
 *     isFavorite: false
 *   }}
 *   onOpenVault={() => console.log('Open vault')}
 * />
 */
export default function StudentCard({ student, onOpenVault }: StudentCardProps) {
  const style = useStyle();
  const { effectType } = useCursorEffects();
  const [isFavorite, setIsFavorite] = useState(student.isFavorite);

  const statusConfig = {
    on_track: {
      label: 'On Track',
      className: `${style.statusSuccess} ${style.statusSuccessText} border ${style.statusSuccess.replace('bg-', 'border-')}/30`,
    },
    needs_help: {
      label: 'Needs Help',
      className: `${style.statusWarning} ${style.statusWarningText} border ${style.statusWarning.replace('bg-', 'border-')}/30`,
    },
    critical: {
      label: 'Critical',
      className: `${style.statusError} ${style.statusErrorText} border ${style.statusError.replace('bg-', 'border-')}/30`,
    },
  };

  const status = statusConfig[student.status];

  return (
    <CursorEffects
      enabled={effectType !== 'none'}
      effectType={effectType}
      className={`${style.bgTertiary} ${style.borderRadius.card} border ${style.borderDefault} overflow-hidden transition-all duration-300 ${style.shadow.card} ${style.shadow.hover} flex flex-col h-full`}
    >
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        className="h-full flex flex-col"
      >
      <div className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <Avatar className={`w-12 h-12 border-2 border-[#573B76]/30 flex-shrink-0`}>
            <AvatarImage src={student.photo} />
            <AvatarFallback className={`${style.accentPrimary}/20 ${style.textAccent}`}>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <h3 className={`${style.textPrimary} truncate mb-1`}>{student.name}</h3>
            <p className={`text-xs ${style.textSecondary}`}>{student.grade}</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className={`p-1.5 ${style.borderRadius.button} ${style.bgHover} transition-colors flex-shrink-0`}
          >
            <Star
              className={`w-4 h-4 transition-all ${
                isFavorite ? 'fill-yellow-400 text-yellow-400' : `${style.textMuted}`
              }`}
            />
          </motion.button>
        </div>

        {/* Status Badge */}
        <div className="mb-4">
          <Badge className={`border ${status.className}`}>
            {status.label}
          </Badge>
        </div>

        {/* Progress Section */}
        <div className="space-y-3 mb-4 flex-1">
          {/* Completion Progress */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className={style.textSecondary}>Completion</span>
              <span className={style.textPrimary}>{student.completionProgress}%</span>
            </div>
            <div className={`h-1.5 ${style.bgPrimary} rounded-full overflow-hidden`}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${student.completionProgress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
              />
            </div>
          </div>

          {/* Readiness */}
          <div className={`flex items-center justify-between py-2 border-y ${style.borderDefault}`}>
            <span className={`text-xs ${style.textSecondary}`}>Readiness</span>
            <span className={`text-sm ${style.textPrimary}`}>{student.readiness}%</span>
          </div>
        </div>

        {/* Critical Info */}
        {student.nextCriticalDoc && (
          <div className={`flex items-start gap-2 mb-4 p-2.5 ${style.accentPrimary}/10 border border-[#573B76]/20 ${style.borderRadius.button}`}>
            <AlertCircle className={`w-3.5 h-3.5 ${style.textAccent} mt-0.5 flex-shrink-0`} />
            <p className={`text-xs ${style.textAccent} leading-relaxed`}>{student.nextCriticalDoc}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenVault}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 ${style.borderRadius.button} ${style.accentPrimary} ${style.accentHover} ${style.accentText} transition-colors duration-200 text-sm`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open Vault
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`p-2 ${style.borderRadius.button} ${style.bgPrimary} ${style.bgHover} ${style.textSecondary} transition-colors duration-200`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
      </motion.div>
    </CursorEffects>
  );
}