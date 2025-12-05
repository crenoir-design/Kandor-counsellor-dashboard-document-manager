import { FileText, ExternalLink, Eye, ArrowRight, Download, Clock, ChevronDown, LayoutGrid, List } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import DocumentViewer from './DocumentViewer';
import { mockDocuments, mockStudents } from '../data/mockData';
import { Document } from '../types';
import { cn } from './ui/utils';
import { useState } from 'react';
import { useStyle } from './StyleProvider';
import { motion } from 'motion/react';
import { CursorEffects } from './CursorEffects';
import { useCursorEffects } from './CursorEffectsProvider';

type RecentUploadsSectionProps = {
  onOpenVault: (studentId: string) => void;
};

type ViewMode = 'grid' | 'table';

export default function RecentUploadsSection({ onOpenVault }: RecentUploadsSectionProps) {
  const style = useStyle();
  const { effectType } = useCursorEffects();
  const [timeFilter, setTimeFilter] = useState('24h');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [viewDocument, setViewDocument] = useState<{ doc: Document; studentName: string } | null>(null);

  // Get recent documents based on time filter
  const recentDocuments = [...mockDocuments]
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
    .slice(0, 12)
    .map(doc => {
      const student = mockStudents[Math.floor(Math.random() * mockStudents.length)];
      return { ...doc, student };
    });

  const displayedDocuments = showMore ? recentDocuments : recentDocuments.slice(0, 6);

  const getValidityBadge = (status: string) => {
    switch (status) {
      case 'valid':
        return <Badge className={`${style.statusSuccess} ${style.statusSuccessText} text-xs h-5`}>Valid</Badge>;
      case 'expiring_soon':
        return <Badge className={`${style.statusWarning} ${style.statusWarningText} text-xs h-5`}>Expiring Soon</Badge>;
      case 'outdated':
        return <Badge className={`${style.statusError} ${style.statusErrorText} text-xs h-5`}>Outdated</Badge>;
      default:
        return null;
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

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
            <div className={`w-10 h-10 ${style.borderRadius.card} ${style.accentPrimary} flex items-center justify-center`}>
              <Clock className="w-5 h-5 text-white" />
            </div>
            <h2 className={`text-lg ${style.textPrimary}`}>Recent Uploads</h2>
            <Badge className={`bg-[#573B76] text-white dark:${style.accentPrimary} dark:${style.accentText}`}>{recentDocuments.length}</Badge>
          </div>
          
          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] dark:bg-gray-800/50 rounded-lg p-1 border border-gray-200 dark:border-gray-700" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                'p-1.5 rounded transition-all',
                viewMode === 'grid' 
                  ? 'bg-[#573B76] text-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              )}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={cn(
                'p-1.5 rounded transition-all',
                viewMode === 'table' 
                  ? 'bg-[#573B76] text-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              )}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          
          {/* Time Filter Dropdown */}
          <Select value={timeFilter} onValueChange={setTimeFilter}>
            <SelectTrigger 
              className={`w-40 h-9 bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] border ${style.borderDefault} text-sm ${style.textPrimary} hover:from-[#F8F6FA] hover:to-[#F3F0F7] transition-all dark:${style.bgTertiary} dark:hover:${style.bgHover.replace('hover:', '')}`} 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 whitespace-nowrap">
                <Clock className="w-3.5 h-3.5" />
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent className={`bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] border ${style.borderDefault} dark:${style.bgSecondary} dark:border-${style.borderDefault}`}>
              <SelectItem value="24h">Past 24 hours</SelectItem>
              <SelectItem value="week">Past week</SelectItem>
              <SelectItem value="month">Past month</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <ChevronDown className={cn(
          `w-5 h-5 ${style.textSecondary} transition-transform duration-200`,
          isCollapsed && "rotate-180"
        )} />
      </button>

      {/* Content */}
      {!isCollapsed && (
        <div className="px-6 pb-6 pt-4 bg-gradient-to-br from-[#F9F7FB] to-[#F3F0F7] dark:bg-transparent">
          {viewMode === 'grid' ? (
            // Grid View
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayedDocuments.map((doc) => (
                <motion.div
                  key={doc.id}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <CursorEffects
                    enabled={effectType !== 'none'}
                    effectType={effectType}
                    className="h-full"
                  >
                    <div className={`h-full bg-gradient-to-br from-white to-gray-50/50 dark:${style.bgTertiary} ${style.borderRadius.card} border ${style.borderDefault} ${style.shadow.hover} overflow-hidden transition-all duration-200 group cursor-pointer`}>
                      {/* Document Preview - Landscape */}
                      <div 
                        onClick={() => setViewDocument({ doc, studentName: doc.student.name })}
                        className={`relative aspect-[16/9] bg-white dark:${style.bgPrimary} flex items-center justify-center border-b ${style.borderDefault} overflow-hidden`}
                      >
                        {/* Preview Background Pattern */}
                        <div className="absolute inset-0 opacity-10" style={{
                          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 10px, rgba(128,128,128,0.1) 10px, rgba(128,128,128,0.1) 20px)`,
                        }} />
                        
                        {/* File Icon */}
                        <FileText className={`w-12 h-12 ${style.textAccent} opacity-50 relative z-10`} />
                        
                        {/* Quick Actions Overlay on Hover - Less dark */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#573B76]/40 via-[#573B76]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className={`${style.bgSecondary} ${style.bgHover} ${style.textPrimary} h-8 w-8 p-0`}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className={`${style.bgSecondary} ${style.bgHover} ${style.textPrimary} h-8 w-8 p-0`}
                          >
                            <Download className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                        
                        {/* Version Badge */}
                        <div className="absolute top-2 right-2">
                          <Badge className={`${style.bgSecondary} ${style.textSecondary} text-xs border ${style.borderDefault}`}>
                            v{doc.versionNumber}
                          </Badge>
                        </div>

                        {/* Student Pill - Large at bottom */}
                        <div className="absolute bottom-2 left-2 right-2">
                          <div className={`${style.bgSecondary} bg-orange-500/5 backdrop-blur-sm border ${style.borderDefault} ${style.borderRadius.input} px-3 py-1.5 flex items-center gap-2 transition-colors duration-200 group-hover:bg-orange-500/10`}>
                            <Avatar className={`w-6 h-6 border ${style.borderDefault}`}>
                              <AvatarImage src={doc.student.photo} alt={doc.student.name} />
                              <AvatarFallback className="text-xs">{doc.student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <span className={`text-xs ${style.textPrimary} truncate`}>{doc.student.name}</span>
                          </div>
                        </div>
                      </div>

                      {/* Document Info */}
                      <div className="p-4 space-y-3">
                        {/* Filename */}
                        <div>
                          <h3 className={`text-sm ${style.textPrimary} truncate mb-1`} title={doc.filename}>
                            {doc.filename}
                          </h3>
                          <p className={`text-xs ${style.textSecondary}`}>
                            {doc.student.name} • {formatDate(doc.uploadedAt)}
                          </p>
                        </div>

                        {/* Metadata */}
                        <div className="flex items-center gap-2">
                          {getValidityBadge(doc.validityStatus)}
                          {doc.isFinal && (
                            <Badge className={`${style.statusInfo} ${style.statusInfoText} text-xs h-5`}>Final</Badge>
                          )}
                          <span className={`text-xs ${style.textSecondary}`}>{doc.size}</span>
                        </div>

                        {/* Actions */}
                        <div className={`flex items-center gap-2 pt-2 border-t ${style.borderDefault}`}>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setViewDocument({ doc, studentName: doc.student.name })}
                            className={`flex-1 h-8 text-xs ${style.bgSecondary} ${style.bgHover} ${style.textSecondary} hover:${style.textPrimary} border ${style.borderDefault}`}
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            Open Document
                          </Button>
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenVault(doc.student.id);
                            }}
                            className={`flex-1 h-8 text-xs ${style.accentPrimary} ${style.accentHover} ${style.accentText}`}
                          >
                            Go to Vault
                            <ArrowRight className="w-3 h-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CursorEffects>
                </motion.div>
              ))}
            </div>
          ) : (
            // Table View
            <div className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} overflow-hidden`}>
              {/* Table Header */}
              <div className={`grid grid-cols-12 gap-4 px-4 py-3 bg-gradient-to-br from-[#F3F0F7] to-[#EDE8F3] dark:${style.bgTertiary} border-b ${style.borderDefault}`}>
                <div className={`col-span-5 text-xs ${style.textSecondary} uppercase tracking-wide`}>Document</div>
                <div className={`col-span-2 text-xs ${style.textSecondary} uppercase tracking-wide`}>Student</div>
                <div className={`col-span-2 text-xs ${style.textSecondary} uppercase tracking-wide`}>Status</div>
                <div className={`col-span-1 text-xs ${style.textSecondary} uppercase tracking-wide`}>Uploaded</div>
                <div className={`col-span-2 text-xs ${style.textSecondary} uppercase tracking-wide text-right`}>Actions</div>
              </div>

              {/* Table Rows */}
              <div>
                {displayedDocuments.map((doc) => (
                  <CursorEffects
                    key={doc.id}
                    enabled={effectType !== 'none'}
                    effectType={effectType}
                  >
                    <motion.div
                      whileHover={{ x: 2 }}
                      transition={{ duration: 0.2 }}
                      className={`grid grid-cols-12 gap-4 px-4 py-3 border-b ${style.borderDefault} last:border-b-0 transition-all duration-200 group cursor-pointer hover:bg-gradient-to-r hover:from-[#573B76]/5 hover:via-[#FF8C42]/5 hover:to-transparent`}
                    >
                      {/* Document Name */}
                      <div 
                        className="col-span-5 flex items-center gap-3"
                        onClick={() => setViewDocument({ doc, studentName: doc.student.name })}
                      >
                        <div className={`w-10 h-10 ${style.borderRadius.card} ${style.bgTertiary} flex items-center justify-center shrink-0`}>
                          <FileText className={`w-5 h-5 ${style.textAccent}`} />
                        </div>
                        <div className="min-w-0">
                          <p className={`text-sm ${style.textPrimary} truncate hover:underline`}>
                            {doc.filename}
                          </p>
                          <p className={`text-xs ${style.textMuted}`}>{doc.size} • v{doc.versionNumber}</p>
                        </div>
                      </div>

                      {/* Student */}
                      <div className="col-span-2 flex items-center gap-2">
                        <Avatar className={`w-7 h-7 border ${style.borderDefault}`}>
                          <AvatarImage src={doc.student.photo} alt={doc.student.name} />
                          <AvatarFallback className="text-xs">{doc.student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <span className={`text-sm ${style.textPrimary} truncate`}>{doc.student.name}</span>
                      </div>

                      {/* Status */}
                      <div className="col-span-2 flex items-center gap-2">
                        {getValidityBadge(doc.validityStatus)}
                        {doc.isFinal && (
                          <Badge className={`${style.statusInfo} ${style.statusInfoText} text-xs h-5`}>Final</Badge>
                        )}
                      </div>

                      {/* Uploaded */}
                      <div className={`col-span-1 flex items-center text-sm ${style.textSecondary}`}>
                        {formatDate(doc.uploadedAt)}
                      </div>

                      {/* Actions */}
                      <div className="col-span-2 flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setViewDocument({ doc, studentName: doc.student.name })}
                          className={`h-8 text-xs ${style.textSecondary} hover:${style.textPrimary}`}
                        >
                          <Eye className="w-3.5 h-3.5 mr-1" />
                          Open
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => onOpenVault(doc.student.id)}
                          className={`h-8 text-xs ${style.accentPrimary} ${style.accentHover} ${style.accentText}`}
                        >
                          Go to Vault
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </motion.div>
                  </CursorEffects>
                ))}
              </div>
            </div>
          )}

          {/* Load More Button */}
          {recentDocuments.length > 6 && !showMore && (
            <button
              onClick={() => setShowMore(true)}
              className={`w-full mt-4 py-3 flex items-center justify-center gap-2 ${style.bgSecondary} ${style.bgHover} ${style.borderRadius.button} border ${style.borderDefault} transition-colors ${style.textSecondary} hover:${style.textPrimary}`}
            >
              <span className="text-sm">Load More</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
      
      {/* Document Viewer */}
      {viewDocument && (
        <DocumentViewer
          document={viewDocument.doc}
          studentName={viewDocument.studentName}
          onClose={() => setViewDocument(null)}
        />
      )}
    </div>
  );
}