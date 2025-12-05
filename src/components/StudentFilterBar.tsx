import { useState } from 'react';
import { Star, Check, AlertCircle, Users, Clock, ChevronDown, LayoutGrid, Table2 } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { cn } from './ui/utils';
import { useStyle } from './StyleProvider';

type StudentFilterBarProps = {
  onFilterChange?: (filters: any) => void;
  viewMode?: 'card' | 'table';
  onViewModeChange?: (mode: 'card' | 'table') => void;
};

export default function StudentFilterBar({ onFilterChange, viewMode = 'card', onViewModeChange }: StudentFilterBarProps) {
  const style = useStyle();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('readiness');

  const statusFilters = [
    { id: 'unassigned', label: 'Unassigned', icon: Users, color: 'bg-gray-600' },
    { id: 'needs-help', label: 'Needs Help', icon: AlertCircle, color: 'bg-red-600' },
    { id: 'on-track', label: 'On Track', icon: Check, color: 'bg-green-600' },
    { id: 'parent-misalign', label: 'Parent Misalign', icon: AlertCircle, color: 'bg-orange-600' },
    { id: 'starred', label: 'Starred', icon: Star, color: 'bg-yellow-600' },
    { id: 'recently-active', label: 'Recently Active', icon: Clock, color: 'bg-blue-600' },
  ];

  const gradeFilters = [
    { id: 'all', label: 'All Grades' },
    { id: 'grade-11', label: 'Grade 11' },
    { id: 'grade-12', label: 'Grade 12' },
  ];

  const handleFilterClick = (filterId: string) => {
    setActiveFilter(filterId);
    onFilterChange?.({ status: filterId, grade: selectedGrade, sortBy });
  };

  const handleGradeClick = (gradeId: string) => {
    setSelectedGrade(gradeId);
    onFilterChange?.({ status: activeFilter, grade: gradeId, sortBy });
  };

  const handleSortChange = (newSort: string) => {
    setSortBy(newSort);
    onFilterChange?.({ status: activeFilter, grade: selectedGrade, sortBy: newSort });
  };

  return (
    <div className="space-y-4">
      {/* Combined First & Second Level - Lists and Status Filters */}
      <div className={`${style.bgTertiary} ${style.borderRadius.card} p-4 border ${style.borderDefault} space-y-4`}>
        {/* Top Row - ALL + Lists */}
        <div className="flex items-center gap-3 flex-wrap">
          <Button
            size="sm"
            onClick={() => handleFilterClick('all')}
            className={cn(
              'h-8 rounded-full transition-all',
              activeFilter === 'all'
                ? 'bg-[#573B76] hover:bg-[#6B4A8F] text-white'
                : `${style.bgSecondary} hover:${style.bgHover} ${style.textSecondary} border ${style.borderDefault}`
            )}
          >
            <Star className="w-3.5 h-3.5 mr-1.5 fill-current" />
            ALL
          </Button>

          <div className={`h-5 w-px ${style.borderDefault}`} />

          <span className={`text-xs ${style.textMuted} uppercase tracking-wider`}>Lists:</span>

          <Button
            size="sm"
            variant="ghost"
            className={`h-7 text-xs ${style.textSecondary} ${style.textPrimary} hover:${style.bgHover} rounded-full px-3`}
          >
            <Star className="w-3 h-3 mr-1.5 fill-yellow-500 text-yellow-500" />
            Grade 11A
          </Button>
          
          <div className={`h-4 w-px ${style.borderDefault}`} />
          
          <Button
            size="sm"
            variant="ghost"
            className={`h-7 text-xs ${style.textSecondary} ${style.textPrimary} hover:${style.bgHover} rounded-full px-3`}
          >
            <Star className="w-3 h-3 mr-1.5 fill-yellow-500 text-yellow-500" />
            Grade 12B
          </Button>
          
          <div className={`h-4 w-px ${style.borderDefault}`} />
          
          <Button
            size="sm"
            variant="ghost"
            className={`h-7 text-xs ${style.textSecondary} hover:${style.textPrimary} hover:${style.bgHover} rounded-full px-3`}
          >
            Grade 11B
          </Button>
          
          <div className={`h-4 w-px ${style.borderDefault}`} />
          
          <Button
            size="sm"
            variant="ghost"
            className={`h-7 text-xs ${style.textSecondary} hover:${style.textPrimary} hover:${style.bgHover} rounded-full px-3`}
          >
            Grade 12A
          </Button>
        </div>

        {/* Separator */}
        <div className={`h-px ${style.borderDefault}`} />

        {/* Status Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {statusFilters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.id;
            
            return (
              <Button
                key={filter.id}
                size="sm"
                onClick={() => handleFilterClick(filter.id)}
                className={cn(
                  'h-8 rounded-full text-xs transition-all',
                  isActive
                    ? `${filter.color} text-white hover:opacity-90`
                    : `${style.bgSecondary} hover:${style.bgHover} ${style.textSecondary} border ${style.borderDefault}`
                )}
              >
                {Icon && <Icon className="w-3.5 h-3.5 mr-1.5" />}
                {filter.label}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Third Level - Sort and Grade Filters - No Box, just spacing */}
      <div className="flex items-center justify-between flex-wrap gap-3 px-1">
        <div className="flex items-center gap-2">
          {/* Sort Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                variant="ghost"
                className={`h-8 text-xs ${style.textSecondary} hover:${style.textPrimary} ${style.bgTertiary} hover:${style.bgHover} border ${style.borderDefault} rounded-full px-4`}
              >
                <span className="mr-2">Sort by: {sortBy === 'readiness' ? 'Readiness' : sortBy === 'name' ? 'Name' : sortBy === 'recent' ? 'Recent Activity' : 'Grade'}</span>
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className={`${style.bgTertiary} border-${style.borderDefault}`}>
              <DropdownMenuItem onClick={() => handleSortChange('readiness')}>
                Sort by Readiness
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleSortChange('name')}>
                Sort by Name
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleSortChange('recent')}>
                Sort by Recent Activity
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleSortChange('grade')}>
                Sort by Grade
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* View Mode Toggle */}
          <div className={`flex items-center gap-1 ${style.bgTertiary} border ${style.borderDefault} rounded-full p-1`}>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onViewModeChange?.('card')}
              className={cn(
                'h-6 w-6 p-0 rounded-full transition-all',
                viewMode === 'card'
                  ? 'bg-[#573B76] text-white hover:bg-[#6B4A8F]'
                  : `${style.textSecondary} hover:${style.textPrimary} hover:bg-transparent`
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onViewModeChange?.('table')}
              className={cn(
                'h-6 w-6 p-0 rounded-full transition-all',
                viewMode === 'table'
                  ? 'bg-[#573B76] text-white hover:bg-[#6B4A8F]'
                  : `${style.textSecondary} hover:${style.textPrimary} hover:bg-transparent`
              )}
            >
              <Table2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Grade Filters */}
          {gradeFilters.map((grade) => (
            <Button
              key={grade.id}
              size="sm"
              onClick={() => handleGradeClick(grade.id)}
              className={cn(
                'h-8 text-xs transition-all rounded-full',
                selectedGrade === grade.id
                  ? 'bg-[#573B76] hover:bg-[#6B4A8F] text-white'
                  : `${style.bgTertiary} hover:${style.bgHover} ${style.textSecondary} border ${style.borderDefault}`
              )}
            >
              {grade.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}