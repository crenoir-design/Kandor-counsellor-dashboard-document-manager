import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import DashboardStats from './DashboardStats';
import StudentList from './StudentList';
import FloatingUploadButton from './FloatingUploadButton';
import RecentUploadsSection from './RecentUploadsSection';
import DocsNeedActionWidget from './DocsNeedActionWidget';
import { mockStudents } from '../data/mockData';
import { useStyle } from './StyleProvider';
import { motion } from 'motion/react';

type VaultHomeProps = {
  onOpenStudentVault: (studentId: string) => void;
};

export default function VaultHome({ onOpenStudentVault }: VaultHomeProps) {
  const style = useStyle();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const autocompleteRef = useRef<HTMLDivElement>(null);

  const filteredStudents = mockStudents.filter((student) => {
    if (searchQuery && !student.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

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

  return (
    <div className={`min-h-screen ${style.bgPrimary} p-4 md:p-6`}>
      {/* Header */}
      <div className="max-w-[1600px] mx-auto mb-6 md:mb-8">
        <div className="mb-6">
          <h1 className={`text-3xl ${style.textPrimary} mb-2`}>Document Manager</h1>
          <p className={`text-sm ${style.textSecondary}`}>
            Review new uploads, verify submissions, and manage all student documents in one place
          </p>
        </div>
        
        {/* Search Bar with Autocomplete - Full Width */}
        <div className="relative" ref={autocompleteRef}>
          <div 
            className={`relative flex items-center bg-white dark:bg-gray-800 border ${style.borderDefault} ${style.borderRadius.card} overflow-hidden hover:border-[#573B76] transition-all ${style.shadow.card}`}
            style={{ backdropFilter: style.backdropBlur }}
          >
            <Search className={`absolute left-5 w-5 h-5 ${style.textSecondary}`} />
            <Input
              placeholder="Search students by name or grade..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAutocomplete(e.target.value.trim().length > 0);
              }}
              onFocus={() => searchQuery.trim() && setShowAutocomplete(true)}
              className={`pl-14 pr-16 bg-transparent border-0 text-sm h-14 ${style.borderRadius.card} focus-visible:ring-0 focus-visible:ring-offset-0 ${style.textPrimary} placeholder:${style.textMuted}`}
            />
            {searchQuery && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSearchQuery('');
                  setShowAutocomplete(false);
                }}
                className={`absolute right-14 h-8 w-8 p-0 ${style.borderRadius.button} ${style.textSecondary} hover:${style.textPrimary} hover:${style.bgHover.replace('hover:', '')}`}
              >
                <X className="w-4 h-4" />
              </Button>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`absolute right-2 w-10 h-10 ${style.accentPrimary} ${style.borderRadius.button} flex items-center justify-center cursor-pointer transition-all hover:${style.accentHover.replace('hover:', '')} ${style.shadow.button}`}
            >
              <Search className="w-5 h-5 text-white" />
            </motion.button>
          </div>

          {/* Autocomplete Dropdown */}
          {showAutocomplete && (
            <div 
              className={`absolute top-full left-0 right-0 mt-2 bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] dark:${style.bgSecondary} border ${style.borderDefault} ${style.borderRadius.card} ${style.shadow.modal} overflow-hidden z-50 max-h-96 overflow-y-auto`}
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
                        onOpenStudentVault(student.id);
                        setShowAutocomplete(false);
                      }}
                      className={`w-full px-4 py-3 hover:bg-gradient-to-br hover:from-[#F9F7FB] hover:to-[#F3F0F7] dark:${style.bgHover} transition-colors flex items-center gap-3 text-left`}
                    >
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={student.photo} alt={student.name} />
                        <AvatarFallback className="bg-[#EDE8F3] dark:bg-purple-900 text-[#573B76] dark:text-purple-300">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${style.textPrimary} truncate`}>{student.name}</p>
                        <p className={`text-xs ${style.textSecondary}`}>{student.grade}</p>
                      </div>
                      <div className={`text-xs ${style.textSecondary}`}>
                        {student.readiness}% ready
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-8 px-4 text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 ${style.borderRadius.card} ${style.bgTertiary} flex items-center justify-center`}>
                    <Search className={`w-8 h-8 ${style.textSecondary}`} />
                  </div>
                  <p className={`text-sm ${style.textPrimary} mb-1`}>No students found</p>
                  <p className={`text-xs ${style.textSecondary}`}>
                    Try a different search term
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto space-y-6 md:space-y-8">
        {/* Dashboard Stats */}
        <DashboardStats />

        {/* Recent Uploads */}
        <div id="recent-uploads-section">
          <RecentUploadsSection onOpenVault={onOpenStudentVault} />
        </div>

        {/* Docs Need Action Widget */}
        <div id="docs-need-action-section">
          <DocsNeedActionWidget onOpenVault={onOpenStudentVault} />
        </div>

        {/* Students Section */}
        <div id="students-section">
          <StudentList
            students={filteredStudents}
            onOpenVault={onOpenStudentVault}
          />
        </div>
      </div>

      {/* Floating Upload Button */}
      <FloatingUploadButton />
    </div>
  );
}