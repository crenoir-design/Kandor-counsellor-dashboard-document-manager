import { motion } from 'motion/react';
import { User, GraduationCap, Target, Calendar, Award } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { useStyle } from './StyleProvider';

type StudentInfoPanelProps = {
  studentId: string;
};

export default function StudentInfoPanel({ studentId }: StudentInfoPanelProps) {
  const style = useStyle();
  
  // Mock student data - in real app would fetch based on studentId
  const student = {
    name: 'Aisha Khan',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    grade: 'Grade 12',
    program: 'B.Pharm',
    readiness: 93,
    counselor: 'Angel Noah',
    enrollmentDate: 'Aug 2023',
    targetUniversities: 5,
  };

  return (
    <div className={`hidden md:block w-64 lg:w-72 xl:w-80 ${style.bgTertiary} border-r ${style.borderDefault} overflow-y-auto flex-shrink-0`}>
      <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
        {/* Student Header */}
        <div className="text-center">
          <Avatar className="w-20 h-20 lg:w-24 lg:h-24 mx-auto mb-3 lg:mb-4 border-4 border-[#573B76]/30">
            <AvatarImage src={student.photo} />
            <AvatarFallback className={`${style.accentPrimary}/20 ${style.textAccent}`}>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <h2 className={`text-lg lg:text-xl ${style.textPrimary} mb-1`}>{student.name}</h2>
          <p className={`text-xs lg:text-sm ${style.textSecondary}`}>{student.grade} • {student.program}</p>
        </div>

        <Separator className={style.borderDefault.replace('border-', 'bg-')} />

        {/* Readiness Circle */}
        <div className="flex flex-col items-center">
          <p className={`text-xs ${style.textSecondary} mb-3`}>Application Readiness</p>
          <div className="relative w-28 h-28 lg:w-32 lg:h-32">
            <svg className="w-28 h-28 lg:w-32 lg:h-32 -rotate-90">
              <circle
                cx="56"
                cy="56"
                r="48"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className={`${style.bgPrimary.replace('bg-', 'text-')} lg:hidden`}
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className={`${style.bgPrimary.replace('bg-', 'text-')} hidden lg:block`}
              />
              <motion.circle
                cx="56"
                cy="56"
                r="48"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                className="text-purple-500 lg:hidden"
                initial={{ strokeDashoffset: 301 }}
                animate={{ strokeDashoffset: 301 - (301 * student.readiness) / 100 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                style={{
                  strokeDasharray: 301,
                }}
              />
              <motion.circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                className="text-purple-500 hidden lg:block"
                initial={{ strokeDashoffset: 352 }}
                animate={{ strokeDashoffset: 352 - (352 * student.readiness) / 100 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                style={{
                  strokeDasharray: 352,
                }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-2xl lg:text-3xl ${style.textPrimary}`}>{student.readiness}%</span>
            </div>
          </div>
        </div>

        <Separator className={style.borderDefault.replace('border-', 'bg-')} />

        {/* Student Details */}
        <div className="space-y-3 lg:space-y-4">
          <div className="flex items-start gap-2 lg:gap-3">
            <div className={`p-2 ${style.accentPrimary}/20 ${style.borderRadius.button} mt-0.5 flex-shrink-0`}>
              <User className={`w-3.5 h-3.5 lg:w-4 lg:h-4 ${style.textAccent}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-xs ${style.textSecondary} mb-1`}>Counselor</p>
              <p className={`text-xs lg:text-sm ${style.textPrimary} truncate`}>{student.counselor}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 lg:gap-3">
            <div className={`p-2 bg-blue-500/20 ${style.borderRadius.button} mt-0.5 flex-shrink-0`}>
              <Calendar className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-blue-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-xs ${style.textSecondary} mb-1`}>Enrolled Since</p>
              <p className={`text-xs lg:text-sm ${style.textPrimary}`}>{student.enrollmentDate}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 lg:gap-3">
            <div className={`p-2 bg-green-500/20 ${style.borderRadius.button} mt-0.5 flex-shrink-0`}>
              <GraduationCap className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-green-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-xs ${style.textSecondary} mb-1`}>Program</p>
              <p className={`text-xs lg:text-sm ${style.textPrimary} truncate`}>{student.program}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 lg:gap-3">
            <div className={`p-2 bg-yellow-500/20 ${style.borderRadius.button} mt-0.5 flex-shrink-0`}>
              <Target className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-yellow-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-xs ${style.textSecondary} mb-1`}>Target Universities</p>
              <p className={`text-xs lg:text-sm ${style.textPrimary}`}>{student.targetUniversities} universities</p>
            </div>
          </div>
        </div>

        <Separator className={style.borderDefault.replace('border-', 'bg-')} />

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-2 lg:gap-3">
          <div className={`${style.bgSecondary} ${style.borderRadius.card} p-2.5 lg:p-3 border ${style.borderDefault}`}>
            <p className={`text-xs ${style.textSecondary} mb-1`}>Documents</p>
            <p className={`text-lg lg:text-xl ${style.textPrimary}`}>24</p>
          </div>
          <div className={`${style.bgSecondary} ${style.borderRadius.card} p-2.5 lg:p-3 border ${style.borderDefault}`}>
            <p className={`text-xs ${style.textSecondary} mb-1`}>Approved</p>
            <p className={`text-lg lg:text-xl ${style.textPrimary}`}>18</p>
          </div>
          <div className={`${style.bgSecondary} ${style.borderRadius.card} p-2.5 lg:p-3 border ${style.borderDefault}`}>
            <p className={`text-xs ${style.textSecondary} mb-1`}>Pending</p>
            <p className={`text-lg lg:text-xl ${style.textPrimary}`}>4</p>
          </div>
          <div className={`${style.bgSecondary} ${style.borderRadius.card} p-2.5 lg:p-3 border ${style.borderDefault}`}>
            <p className={`text-xs ${style.textSecondary} mb-1`}>Expiring</p>
            <p className="text-lg lg:text-xl text-yellow-400">2</p>
          </div>
        </div>
      </div>
    </div>
  );
}