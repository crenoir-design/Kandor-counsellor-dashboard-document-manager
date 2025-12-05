import { Search, Star, AlertCircle, Clock, CheckCircle, FileWarning } from 'lucide-react';
import { Badge } from './ui/badge';
import { useStyle } from './StyleProvider';

type FiltersSidebarProps = {
  selectedFilters: {
    grade: string[];
    status: string[];
    favorites: boolean;
  };
  onFiltersChange: (filters: any) => void;
};

const grades = ['Grade 11A', 'Grade 11B', 'Grade 12A', 'Grade 12B'];
const quickFilters = [
  { id: 'missing', label: 'Missing Docs', icon: FileWarning, count: 8 },
  { id: 'expiring', label: 'Expiring Soon', icon: Clock, count: 12 },
  { id: 'pending', label: 'Pending Approval', icon: AlertCircle, count: 5 },
  { id: 'verified', label: 'Needs Verification', icon: CheckCircle, count: 15 },
];

export default function FiltersSidebar({ selectedFilters, onFiltersChange }: FiltersSidebarProps) {
  const style = useStyle();
  
  const toggleGrade = (grade: string) => {
    const newGrades = selectedFilters.grade.includes(grade)
      ? selectedFilters.grade.filter(g => g !== grade)
      : [...selectedFilters.grade, grade];
    onFiltersChange({ ...selectedFilters, grade: newGrades });
  };

  return (
    <div className={`w-72 ${style.bgTertiary} border-r ${style.borderDefault} overflow-y-auto`}>
      <div className="p-6 space-y-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 ${style.accentPrimary} ${style.borderRadius.button} flex items-center justify-center`}>
            <span className={`${style.accentText}`}>K</span>
          </div>
          <span className={`text-xl ${style.textPrimary}`}>Vault</span>
        </div>

        {/* Favorites */}
        <div>
          <button
            onClick={() => onFiltersChange({ ...selectedFilters, favorites: !selectedFilters.favorites })}
            className={`w-full flex items-center gap-2 px-4 py-2.5 ${style.borderRadius.button} transition-all ${
              selectedFilters.favorites
                ? `${style.accentPrimary} bg-opacity-20 ${style.textAccent} border ${style.borderDefault}`
                : `${style.bgSecondary} ${style.textSecondary} ${style.bgHover}`
            }`}
          >
            <Star className={`w-4 h-4 ${selectedFilters.favorites ? `fill-current ${style.textAccent}` : ''}`} />
            <span>Starred Students</span>
          </button>
        </div>

        {/* Cohort Filters */}
        <div>
          <h3 className={`${style.textSecondary} text-sm mb-3`}>Cohort</h3>
          <div className="space-y-2">
            {grades.map((grade) => (
              <button
                key={grade}
                onClick={() => toggleGrade(grade)}
                className={`w-full text-left px-4 py-2 ${style.borderRadius.button} transition-all ${
                  selectedFilters.grade.includes(grade)
                    ? `${style.accentPrimary} bg-opacity-20 ${style.textAccent} border ${style.borderDefault}`
                    : `${style.textSecondary} ${style.bgHover}`
                }`}
              >
                {grade}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Filters */}
        <div>
          <h3 className={`${style.textSecondary} text-sm mb-3`}>Quick Filters</h3>
          <div className="space-y-2">
            {quickFilters.map((filter) => (
              <button
                key={filter.id}
                className={`w-full flex items-center justify-between px-4 py-2.5 ${style.borderRadius.button} ${style.textSecondary} ${style.bgHover} transition-all group`}
              >
                <div className="flex items-center gap-3">
                  <filter.icon className="w-4 h-4" />
                  <span className="text-sm">{filter.label}</span>
                </div>
                <Badge variant="secondary" className={`${style.bgSecondary} ${style.textSecondary} border ${style.borderDefault}`}>
                  {filter.count}
                </Badge>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}