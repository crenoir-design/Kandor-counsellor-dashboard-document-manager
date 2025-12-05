import { useState } from 'react';
import { Student } from '../App';
import StudentCard from './StudentCard';
import StudentFilterBar from './StudentFilterBar';
import { ChevronDown, Users } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { cn } from './ui/utils';
import { useStyle } from './StyleProvider';

type StudentListProps = {
  students: Student[];
  onOpenVault: (studentId: string) => void;
};

export default function StudentList({ students, onOpenVault }: StudentListProps) {
  const style = useStyle();
  const [filters, setFilters] = useState({
    status: 'all',
    grade: 'all',
    sortBy: 'readiness',
  });
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');
  const [isCollapsed, setIsCollapsed] = useState(false);

  let filteredStudents = [...students];

  // Filter by status
  if (filters.status !== 'all') {
    const statusMap: Record<string, string> = {
      'needs-help': 'needs_help',
      'on-track': 'on_track',
      'parent-misalign': 'critical',
      'recently-active': 'on_track',
    };
    const mappedStatus = statusMap[filters.status] || filters.status;
    filteredStudents = filteredStudents.filter(s => s.status === mappedStatus);
  }

  // Filter by grade
  if (filters.grade !== 'all') {
    filteredStudents = filteredStudents.filter(s => {
      if (filters.grade === 'grade-11') return s.grade.includes('11');
      if (filters.grade === 'grade-12') return s.grade.includes('12');
      return true;
    });
  }

  // Sort
  filteredStudents.sort((a, b) => {
    if (filters.sortBy === 'name') return a.name.localeCompare(b.name);
    if (filters.sortBy === 'readiness') return b.readiness - a.readiness;
    if (filters.sortBy === 'recent') return 0; // Would sort by last activity in real app
    if (filters.sortBy === 'grade') return a.grade.localeCompare(b.grade);
    return 0;
  });

  return (
    <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} ${style.shadow.card} overflow-hidden transition-all duration-300`}>
      {/* Header */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={cn(
          `w-full px-6 py-4 flex items-center justify-between transition-all duration-200`,
          !isCollapsed 
            ? `bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] hover:from-[#F3F0F7] hover:to-[#EDE8F3] dark:${style.bgSecondary} dark:${style.bgHover}`
            : `${style.bgHover}`
        )}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 ${style.borderRadius.card} bg-[#573B76] flex items-center justify-center`}>
              <Users className="w-5 h-5 text-white" />
            </div>
            <h2 className={`text-lg ${style.textPrimary}`}>Students</h2>
            <Badge className="bg-[#573B76] text-white">{students.length}</Badge>
          </div>
        </div>

        <ChevronDown className={cn(
          `w-5 h-5 ${style.textSecondary} transition-transform duration-200`,
          isCollapsed && "rotate-180"
        )} />
      </button>

      {/* Content */}
      {!isCollapsed && (
        <div className="px-6 pb-6">
          {/* Filter Bar */}
          <div className="mb-6">
            <StudentFilterBar 
              onFilterChange={setFilters} 
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          </div>

          {/* Student Cards Grid or Table */}
          {viewMode === 'card' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  student={student}
                  onOpenVault={() => onOpenVault(student.id)}
                />
              ))}
            </div>
          ) : (
            <div className={`${style.bgTertiary} border ${style.borderDefault} ${style.borderRadius.card} overflow-hidden`}>
              <table className="w-full">
                <thead className={`${style.bgSecondary} border-b ${style.borderDefault}`}>
                  <tr>
                    <th className={`text-left px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Student</th>
                    <th className={`text-left px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Grade</th>
                    <th className={`text-left px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Status</th>
                    <th className={`text-left px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Readiness</th>
                    <th className={`text-left px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Last Active</th>
                    <th className={`text-right px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student, index) => (
                    <tr 
                      key={student.id}
                      className={cn(
                        `${style.bgHover} transition-colors border-b ${style.borderDefault} last:border-0`,
                        index % 2 === 0 ? style.bgTertiary : ''
                      )}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full overflow-hidden">
                            <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
                          </div>
                          <span className={`text-sm ${style.textPrimary}`}>{student.name}</span>
                        </div>
                      </td>
                      <td className={`px-4 py-3 text-sm ${style.textSecondary}`}>{student.grade}</td>
                      <td className="px-4 py-3">
                        <Badge className={cn(
                          'text-xs',
                          student.status === 'on_track' && 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
                          student.status === 'needs_help' && 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
                          student.status === 'critical' && 'bg-rose-100 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400'
                        )}>
                          {student.status === 'on_track' ? 'On Track' : student.status === 'needs_help' ? 'Needs Help' : 'Critical'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden max-w-[100px]">
                            <div 
                              className="h-full bg-[#573B76] rounded-full transition-all"
                              style={{ width: `${student.readiness}%` }}
                            />
                          </div>
                          <span className={`text-xs ${style.textSecondary} min-w-[35px]`}>{student.readiness}%</span>
                        </div>
                      </td>
                      <td className={`px-4 py-3 text-sm ${style.textSecondary}`}>{student.lastActive}</td>
                      <td className="px-4 py-3 text-right">
                        <Button
                          size="sm"
                          onClick={() => onOpenVault(student.id)}
                          className={`h-7 text-xs ${style.accentPrimary} ${style.accentHover} ${style.accentText}`}
                        >
                          Open Vault
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <p className={style.textMuted}>No students found matching the selected filters.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}