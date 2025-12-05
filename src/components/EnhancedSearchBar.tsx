import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Search, Filter, Star, X } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { mockStudents } from '../data/mockData';
import { useStyle } from './StyleProvider';

type EnhancedSearchBarProps = {
  currentStudentIndex: number;
  totalStudents: number;
  onNavigate: (direction: 'prev' | 'next') => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  studentList: string;
  onStudentListChange: (value: string) => void;
  showFavoritesOnly: boolean;
  onToggleFavorites: () => void;
};

export default function EnhancedSearchBar({
  currentStudentIndex,
  totalStudents,
  onNavigate,
  canGoPrevious,
  canGoNext,
  searchQuery,
  onSearchChange,
  studentList,
  onStudentListChange,
  showFavoritesOnly,
  onToggleFavorites,
}: EnhancedSearchBarProps) {
  const style = useStyle();
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [filteredStudents, setFilteredStudents] = useState(mockStudents);
  const [showPrevTooltip, setShowPrevTooltip] = useState(false);
  const [showNextTooltip, setShowNextTooltip] = useState(false);
  const autocompleteRef = useRef<HTMLDivElement>(null);

  // Get previous and next student names
  const prevStudent = canGoPrevious ? mockStudents[currentStudentIndex - 1] : null;
  const nextStudent = canGoNext ? mockStudents[currentStudentIndex + 1] : null;

  // Filter students based on search query and filters
  useEffect(() => {
    let filtered = [...mockStudents];

    // Apply favorites filter
    if (showFavoritesOnly) {
      filtered = filtered.filter(s => s.isFavorite);
    }

    // Apply search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(s => 
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.grade.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredStudents(filtered);
    setShowAutocomplete(searchQuery.trim().length > 0);
  }, [searchQuery, showFavoritesOnly]);

  // Close autocomplete when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (autocompleteRef.current && !autocompleteRef.current.contains(event.target as Node)) {
        setShowAutocomplete(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const hasActiveFilters = showFavoritesOnly;
  const noResultsFound = searchQuery.trim() && filteredStudents.length === 0;

  const handleClearFilters = () => {
    if (showFavoritesOnly) onToggleFavorites();
    onSearchChange('');
  };

  return (
    <div 
      className={`${style.bgSecondary} border-b ${style.borderDefault} p-4 ${style.shadow.card}`}
      style={{ backdropFilter: style.backdropBlur }}
    >
      <div className="flex items-center gap-4">
        {/* Left Navigation - Previous */}
        <div className="relative">
          <Button
            size="lg"
            variant="ghost"
            onClick={() => onNavigate('prev')}
            onMouseEnter={() => setShowPrevTooltip(true)}
            onMouseLeave={() => setShowPrevTooltip(false)}
            disabled={!canGoPrevious}
            className={`h-11 px-5 ${style.bgTertiary} ${style.borderHover} ${style.textPrimary} disabled:opacity-30 disabled:cursor-not-allowed border ${style.borderDefault} ${style.borderRadius.button} transition-all gap-2 ${style.shadow.button}`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-sm">Previous</span>
          </Button>
          
          {/* Previous Student Tooltip */}
          {showPrevTooltip && prevStudent && (
            <div className="absolute top-full left-0 mt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div 
                className={`${style.bgSecondary} border ${style.borderDefault} ${style.borderRadius.card} px-4 py-3 ${style.shadow.modal} flex items-center gap-3 min-w-[200px]`}
                style={{ backdropFilter: style.backdropBlur }}
              >
                <Avatar className="w-9 h-9 border-2 border-[#573B76]/20">
                  <AvatarImage src={prevStudent.photo} alt={prevStudent.name} />
                  <AvatarFallback className="bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 text-xs">
                    {prevStudent.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className={`text-sm ${style.textPrimary}`}>{prevStudent.name}</p>
                  <p className={`text-xs ${style.textSecondary}`}>{prevStudent.grade}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Center Search Bar with Autocomplete */}
        <div className="flex-1 max-w-2xl relative" ref={autocompleteRef}>
          <div className="relative">
            <div className={`relative flex items-center bg-white dark:bg-gray-800 border ${style.borderDefault} ${style.borderRadius.input} overflow-hidden focus-within:border-[#573B76] transition-colors`}>
              <Search className={`absolute left-4 w-4 h-4 ${style.textSecondary}`} />
              <Input
                placeholder="Search students by name or grade..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => searchQuery.trim() && setShowAutocomplete(true)}
                className={`pl-11 pr-24 bg-transparent border-0 text-sm h-11 ${style.borderRadius.input} focus-visible:ring-0 focus-visible:ring-offset-0 ${style.textPrimary}`}
              />
              {searchQuery && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onSearchChange('')}
                  className={`absolute right-14 h-7 w-7 p-0 ${style.borderRadius.input} hover:${style.bgTertiary}`}
                >
                  <X className="w-3.5 h-3.5" />
                </Button>
              )}
              <Button
                size="sm"
                className={`absolute right-1.5 h-8 px-4 bg-[#573B76] hover:bg-[#6B4A8F] text-white ${style.borderRadius.input}`}
              >
                <Search className="w-3.5 h-3.5 mr-1.5" />
                Search
              </Button>
            </div>

            {/* Autocomplete Dropdown */}
            {showAutocomplete && (
              <div 
                className={`absolute top-full left-0 right-0 mt-2 ${style.bgSecondary} border ${style.borderDefault} ${style.borderRadius.card} ${style.shadow.modal} overflow-hidden z-50 max-h-96 overflow-y-auto`}
                style={{ backdropFilter: style.backdropBlur }}
              >
                {filteredStudents.length > 0 ? (
                  <div className="py-2">
                    <div className={`px-4 py-2 text-xs ${style.textSecondary} uppercase tracking-wider`}>
                      {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''} found
                    </div>
                    {filteredStudents.slice(0, 8).map((student) => (
                      <button
                        key={student.id}
                        onClick={() => {
                          onSearchChange(student.name);
                          setShowAutocomplete(false);
                        }}
                        className={`w-full px-4 py-3 ${style.bgHover} transition-colors flex items-center gap-3 text-left`}
                      >
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={student.photo} alt={student.name} />
                          <AvatarFallback className="bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 text-xs">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm ${style.textPrimary} truncate`}>{student.name}</p>
                          <p className={`text-xs ${style.textSecondary}`}>{student.grade}</p>
                        </div>
                        {student.isFavorite && (
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 px-4 text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 ${style.borderRadius.card} ${style.bgTertiary} flex items-center justify-center`}>
                      <Search className={`w-8 h-8 ${style.textSecondary}`} />
                    </div>
                    <p className={`text-sm ${style.textPrimary} mb-1`}>No students found</p>
                    <p className={`text-xs ${style.textSecondary} mb-4`}>
                      Try adjusting your search or filters
                    </p>
                    {hasActiveFilters && (
                      <Button
                        size="sm"
                        onClick={handleClearFilters}
                        className={`bg-[#573B76] hover:bg-[#6B4A8F] text-white ${style.borderRadius.button}`}
                      >
                        Remove Filters
                      </Button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Filters */}
        <div className="flex items-center gap-2">
          {/* Class Filter */}
          <Select value={studentList} onValueChange={onStudentListChange}>
            <SelectTrigger className={`h-10 px-4 ${style.bgTertiary} ${style.borderHover} border ${style.borderDefault} ${style.borderRadius.button} gap-2 ${style.shadow.button}`}>
              <Filter className="w-4 h-4 text-purple-400" />
              <SelectValue placeholder="Select class" />
            </SelectTrigger>
            <SelectContent className={`${style.bgSecondary} border ${style.borderDefault}`}>
              <SelectItem value="class-12">Class 12th A</SelectItem>
              <SelectItem value="class-12-b">Class 12th B</SelectItem>
              <SelectItem value="class-11">Class 11th A</SelectItem>
              <SelectItem value="class-11-b">Class 11th B</SelectItem>
              <SelectItem value="class-10">Class 10th</SelectItem>
            </SelectContent>
          </Select>

          {/* Favorites Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleFavorites}
            className={`h-10 w-10 p-0 ${style.borderRadius.button} border ${
              showFavoritesOnly 
                ? 'bg-yellow-500/10 border-yellow-500/50 hover:bg-yellow-500/20' 
                : `${style.bgTertiary} ${style.borderDefault} ${style.bgHover}`
            } ${style.shadow.button}`}
          >
            <Star 
              className={`w-4 h-4 ${
                showFavoritesOnly ? 'text-yellow-500 fill-yellow-500' : style.textSecondary
              }`} 
            />
          </Button>

          {/* Student Count */}
          <div className={`flex items-center gap-2 px-4 py-2 ${style.borderRadius.button} bg-white dark:bg-gray-800 border ${style.borderDefault} ${style.shadow.button}`}>
            <span className={`text-sm ${style.textSecondary} whitespace-nowrap`}>
              {currentStudentIndex + 1} of {totalStudents}
            </span>
          </div>
        </div>

        {/* Right Navigation - Next */}
        <div className="relative">
          <Button
            size="lg"
            variant="ghost"
            onClick={() => onNavigate('next')}
            onMouseEnter={() => setShowNextTooltip(true)}
            onMouseLeave={() => setShowNextTooltip(false)}
            disabled={!canGoNext}
            className={`h-11 px-5 ${style.bgTertiary} ${style.borderHover} ${style.textPrimary} disabled:opacity-30 disabled:cursor-not-allowed border ${style.borderDefault} ${style.borderRadius.button} transition-all gap-2 ${style.shadow.button}`}
          >
            <span className="text-sm">Next</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
          
          {/* Next Student Tooltip */}
          {showNextTooltip && nextStudent && (
            <div className="absolute top-full right-0 mt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div 
                className={`${style.bgSecondary} border ${style.borderDefault} ${style.borderRadius.card} px-4 py-3 ${style.shadow.modal} flex items-center gap-3 min-w-[200px]`}
                style={{ backdropFilter: style.backdropBlur }}
              >
                <Avatar className="w-9 h-9 border-2 border-purple-500/20">
                  <AvatarImage src={nextStudent.photo} alt={nextStudent.name} />
                  <AvatarFallback className="bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 text-xs">
                    {nextStudent.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className={`text-sm ${style.textPrimary}`}>{nextStudent.name}</p>
                  <p className={`text-xs ${style.textSecondary}`}>{nextStudent.grade}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}