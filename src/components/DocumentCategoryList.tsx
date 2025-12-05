import { FileText, CreditCard, Plane, GraduationCap, Award, Heart, FileCheck, Briefcase, Home, Shield } from 'lucide-react';
import { useStyle } from './StyleProvider';

const categories = [
  {
    id: 'all',
    name: 'All Documents',
    icon: FileText,
    uploaded: 42,
    required: 45,
    progress: 93,
  },
  {
    id: 'academic',
    name: 'Academic',
    icon: GraduationCap,
    uploaded: 8,
    required: 8,
    progress: 100,
  },
  {
    id: 'id',
    name: 'ID Documents',
    icon: CreditCard,
    uploaded: 5,
    required: 5,
    progress: 100,
  },
  {
    id: 'tests',
    name: 'Test Scores',
    icon: FileCheck,
    uploaded: 4,
    required: 4,
    progress: 100,
  },
  {
    id: 'school',
    name: 'School Docs',
    icon: Home,
    uploaded: 6,
    required: 6,
    progress: 100,
  },
  {
    id: 'application',
    name: 'Application Docs',
    icon: FileText,
    uploaded: 10,
    required: 12,
    progress: 83,
  },
  {
    id: 'financial',
    name: 'Financial',
    icon: CreditCard,
    uploaded: 4,
    required: 5,
    progress: 80,
  },
  {
    id: 'university',
    name: 'University Responses',
    icon: Mail,
    uploaded: 3,
    required: 3,
    progress: 100,
  },
  {
    id: 'visa',
    name: 'Visa',
    icon: Plane,
    uploaded: 2,
    required: 2,
    progress: 100,
  },
  {
    id: 'predeparture',
    name: 'Pre-departure',
    icon: Package,
    uploaded: 0,
    required: 0,
    progress: 0,
  },
];

type DocumentCategoryListProps = {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
};

export default function DocumentCategoryList({
  selectedCategory,
  onSelectCategory,
}: DocumentCategoryListProps) {
  const style = useStyle();
  
  return (
    <div className={`w-80 ${style.bgTertiary} border-r ${style.borderDefault} overflow-y-auto`}>
      <div className="p-6">
        <h3 className={`${style.textPrimary} mb-4`}>Document Categories</h3>
        <div className="space-y-1">
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;
            const progressColor =
              category.progress === 100
                ? style.statusSuccess.replace('bg-', 'text-')
                : category.progress >= 80
                ? style.statusWarning.replace('bg-', 'text-')
                : style.statusError.replace('bg-', 'text-');

            return (
              <button
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 ${style.borderRadius.button} transition-all ${
                  isSelected
                    ? `${style.accentPrimary} bg-opacity-20 ${style.textAccent} border ${style.borderDefault}`
                    : `${style.textSecondary} ${style.bgHover}`
                }`}
              >
                <category.icon className="w-5 h-5 flex-shrink-0" />
                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm truncate">{category.name}</p>
                  <p className={`text-xs ${style.textSecondary}`}>
                    {category.uploaded} / {category.required}
                  </p>
                </div>

                {/* Progress Ring */}
                <div className="relative w-10 h-10 flex-shrink-0">
                  <svg className="w-10 h-10 transform -rotate-90">
                    <circle
                      cx="20"
                      cy="20"
                      r="16"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      className={style.bgSecondary.replace('bg-', 'text-')}
                    />
                    <circle
                      cx="20"
                      cy="20"
                      r="16"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 16}`}
                      strokeDashoffset={`${2 * Math.PI * 16 * (1 - category.progress / 100)}`}
                      className={`transition-all ${progressColor}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className={`absolute inset-0 flex items-center justify-center text-xs ${progressColor}`}>
                    {category.progress}%
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}