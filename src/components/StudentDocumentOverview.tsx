import { useState } from 'react';
import { Search, FileText, LayoutGrid, Table2 } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import CompactStudentPanel from './CompactStudentPanel';
import DocumentTypeSelector from './DocumentTypeSelector';
import DocumentCardGrid from './DocumentCardGrid';
import AddDocumentDialog from './AddDocumentDialog';
import DocumentViewer from './DocumentViewer';
import EnhancedSearchBar from './EnhancedSearchBar';
import { mockDocuments, mockStudents } from '../data/mockData';
import { Document } from '../types';
import { useStyle } from './StyleProvider';
import { cn } from './ui/utils';

type StudentDocumentOverviewProps = {
  studentId: string;
  onBack: () => void;
};

export default function StudentDocumentOverview({ studentId, onBack }: StudentDocumentOverviewProps) {
  const style = useStyle();
  const [selectedDocType, setSelectedDocType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [documentSearchQuery, setDocumentSearchQuery] = useState('');
  const [studentList, setStudentList] = useState<string>('class-12');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isAddDocumentOpen, setIsAddDocumentOpen] = useState(false);
  const [viewerDocument, setViewerDocument] = useState<Document | null>(null);
  const [documentViewMode, setDocumentViewMode] = useState<'card' | 'table'>('card');
  const [filterStatus, setFilterStatus] = useState<'all' | 'valid' | 'needs_approval' | 'needs_attention'>('all');

  const currentStudentIndex = mockStudents.findIndex(s => s.id === studentId);
  const currentStudent = mockStudents[currentStudentIndex];
  const canGoPrevious = currentStudentIndex > 0;
  const canGoNext = currentStudentIndex < mockStudents.length - 1;

  const handleNavigateStudent = (direction: 'prev' | 'next') => {
    if (direction === 'prev' && canGoPrevious) {
      onBack();
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('navigate-student', { 
          detail: { studentId: mockStudents[currentStudentIndex - 1].id } 
        }));
      }, 0);
    } else if (direction === 'next' && canGoNext) {
      onBack();
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('navigate-student', { 
          detail: { studentId: mockStudents[currentStudentIndex + 1].id } 
        }));
      }, 0);
    }
  };

  const handleAddDocument = () => {
    setIsAddDocumentOpen(true);
  };

  const handleViewDocument = (doc: Document) => {
    setViewerDocument(doc);
  };

  const handleToggleFavorites = () => {
    setShowFavoritesOnly(!showFavoritesOnly);
  };

  // Filter documents by both search queries
  const filteredDocuments = mockDocuments.filter((doc) => {
    // Filter by document search (within cards)
    if (documentSearchQuery && !doc.filename.toLowerCase().includes(documentSearchQuery.toLowerCase())) {
      return false;
    }
    // Filter by selected type
    if (selectedDocType !== 'all' && doc.category !== selectedDocType) {
      return false;
    }
    // Filter by status
    if (filterStatus === 'valid' && doc.validityStatus !== 'valid') {
      return false;
    }
    if (filterStatus === 'needs_approval' && doc.verificationStatus !== 'needs_verification') {
      return false;
    }
    if (filterStatus === 'needs_attention' && !['expiring_soon', 'expired', 'outdated'].includes(doc.validityStatus)) {
      return false;
    }
    return true;
  });

  // Sort by most recent
  const sortedDocuments = [...filteredDocuments].sort((a, b) => {
    return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime();
  });

  // Filter students by search query and favorites
  const filteredStudents = mockStudents.filter((student) => {
    if (searchQuery && !student.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (showFavoritesOnly && !student.isFavorite) {
      return false;
    }
    return true;
  });

  return (
    <div className={`flex h-screen overflow-hidden ${style.bgPrimary}`}>
      {/* LEFT PANEL - Compact Student Info */}
      <CompactStudentPanel
        studentId={studentId}
        onBack={onBack}
        onAddDocument={handleAddDocument}
      />

      {/* Separator */}
      <div className={`w-px ${style.borderDefault}`} />

      {/* RIGHT PANEL */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Fixed Top Navigation Bar - Full Width */}
        <EnhancedSearchBar
          currentStudentIndex={currentStudentIndex}
          totalStudents={mockStudents.length}
          onNavigate={handleNavigateStudent}
          canGoPrevious={canGoPrevious}
          canGoNext={canGoNext}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          studentList={studentList}
          onStudentListChange={setStudentList}
          showFavoritesOnly={showFavoritesOnly}
          onToggleFavorites={handleToggleFavorites}
        />

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Document Vault Box - Always show, don't replace with "No Results Found" */}
          <div 
            className={`${style.bgTertiary} ${style.borderRadius.card} border ${style.borderDefault} ${style.shadow.card} flex flex-col overflow-hidden`}
            style={{ backdropFilter: style.backdropBlur }}
          >
            {/* Document Vault Header */}
            <div className={`px-6 py-3 border-b ${style.borderDefault}`}>
              <div className="flex items-center gap-2">
                <FileText className={`w-5 h-5 ${style.textAccent}`} />
                <h1 className={`text-lg ${style.textPrimary}`}>Document Vault</h1>
              </div>
            </div>

            {/* Document Browser Widget */}
            <div className="flex overflow-hidden" style={{ minHeight: '600px' }}>
              {/* Left Sub-Panel - Document Types */}
              <div className={`w-64 border-r ${style.borderDefault} p-4 overflow-y-auto`}>
                <h3 className={`text-sm ${style.textSecondary} mb-3`}>Document Types</h3>
                <DocumentTypeSelector
                  selectedType={selectedDocType}
                  onSelectType={setSelectedDocType}
                />
              </div>

              {/* Right Sub-Panel - Document Cards */}
              <div className="flex-1 overflow-y-auto flex flex-col">
                {/* Secondary Search Bar for Documents - Redesigned Layout */}
                <div className={`px-6 py-4 border-b ${style.borderDefault} space-y-3`}>
                  {/* First Row: Search Bar + View Toggle */}
                  <div className="flex items-center gap-3">
                    {/* Search Bar */}
                    <div className="flex-1 relative">
                      <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${style.textMuted}`} />
                      <Input
                        type="text"
                        placeholder="Search documents..."
                        value={documentSearchQuery}
                        onChange={(e) => setDocumentSearchQuery(e.target.value)}
                        className={`pl-10 h-9 bg-white dark:bg-gray-800 border ${style.borderDefault} ${style.borderRadius.input} ${style.textPrimary} placeholder:${style.textMuted} focus:outline-none focus:border-[#573B76] transition-colors`}
                      />
                    </div>

                    {/* View Mode Toggle */}
                    <div className={`flex items-center gap-1 bg-white dark:bg-gray-800 border ${style.borderDefault} rounded-lg p-1`}>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setDocumentViewMode('card')}
                        className={cn(
                          'h-7 w-7 p-0 rounded transition-all',
                          documentViewMode === 'card'
                            ? 'bg-[#573B76] text-white hover:bg-[#6B4A8F]'
                            : `${style.textSecondary} hover:${style.textPrimary} hover:bg-transparent`
                        )}
                      >
                        <LayoutGrid className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setDocumentViewMode('table')}
                        className={cn(
                          'h-7 w-7 p-0 rounded transition-all',
                          documentViewMode === 'table'
                            ? 'bg-[#573B76] text-white hover:bg-[#6B4A8F]'
                            : `${style.textSecondary} hover:${style.textPrimary} hover:bg-transparent`
                        )}
                      >
                        <Table2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Second Row: Filter Tabs */}
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setFilterStatus('all')}
                      className={cn(
                        'h-8 text-xs rounded-lg px-4 transition-all',
                        filterStatus === 'all'
                          ? 'bg-[#573B76] text-white hover:bg-[#6B4A8F]'
                          : `bg-white dark:bg-gray-800 ${style.textSecondary} hover:${style.textPrimary} border ${style.borderDefault}`
                      )}
                    >
                      All {sortedDocuments.length > 0 && `(${sortedDocuments.length})`}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setFilterStatus('valid')}
                      className={cn(
                        'h-8 text-xs rounded-lg px-4 transition-all',
                        filterStatus === 'valid'
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : `bg-white dark:bg-gray-800 ${style.textSecondary} hover:${style.textPrimary} border ${style.borderDefault}`
                      )}
                    >
                      Valid
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setFilterStatus('needs_approval')}
                      className={cn(
                        'h-8 text-xs rounded-lg px-4 transition-all',
                        filterStatus === 'needs_approval'
                          ? 'bg-amber-600 text-white hover:bg-amber-700'
                          : `bg-white dark:bg-gray-800 ${style.textSecondary} hover:${style.textPrimary} border ${style.borderDefault}`
                      )}
                    >
                      Needs Approval
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setFilterStatus('needs_attention')}
                      className={cn(
                        'h-8 text-xs rounded-lg px-4 transition-all',
                        filterStatus === 'needs_attention'
                          ? 'bg-rose-600 text-white hover:bg-rose-700'
                          : `bg-white dark:bg-gray-800 ${style.textSecondary} hover:${style.textPrimary} border ${style.borderDefault}`
                      )}
                    >
                      Needs Attention
                    </Button>
                  </div>
                </div>

                {/* Document Cards or Table */}
                <div className="p-6 flex-1">
                  {documentViewMode === 'card' ? (
                    <DocumentCardGrid 
                      documents={sortedDocuments}
                      onOpenViewer={handleViewDocument}
                    />
                  ) : (
                    <div className={`${style.bgSecondary} border ${style.borderDefault} ${style.borderRadius.card} overflow-hidden`}>
                      <table className="w-full">
                        <thead className={`${style.bgTertiary} border-b ${style.borderDefault}`}>
                          <tr>
                            <th className={`text-left px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Filename</th>
                            <th className={`text-left px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Category</th>
                            <th className={`text-left px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Status</th>
                            <th className={`text-left px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Size</th>
                            <th className={`text-left px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Uploaded</th>
                            <th className={`text-right px-4 py-3 text-xs ${style.textSecondary} uppercase tracking-wider`}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sortedDocuments.map((doc, index) => (
                            <tr 
                              key={doc.id}
                              className={cn(
                                `${style.bgHover} transition-colors border-b ${style.borderDefault} last:border-0`,
                                index % 2 === 0 ? style.bgTertiary : ''
                              )}
                            >
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <FileText className={`w-4 h-4 ${style.textAccent}`} />
                                  <span className={`text-sm ${style.textPrimary} truncate max-w-[300px]`}>{doc.filename}</span>
                                </div>
                              </td>
                              <td className={`px-4 py-3 text-sm ${style.textSecondary} capitalize`}>{doc.category}</td>
                              <td className="px-4 py-3">
                                <Badge className={cn(
                                  'text-xs',
                                  doc.validityStatus === 'valid' && `${style.statusSuccess} ${style.statusSuccessText}`,
                                  doc.validityStatus === 'expiring_soon' && `${style.statusWarning} ${style.statusWarningText}`,
                                  doc.validityStatus === 'outdated' && `${style.statusError} ${style.statusErrorText}`
                                )}>
                                  {doc.validityStatus === 'valid' ? 'Valid' : doc.validityStatus === 'expiring_soon' ? 'Expiring' : 'Outdated'}
                                </Badge>
                              </td>
                              <td className={`px-4 py-3 text-sm ${style.textSecondary}`}>{doc.size}</td>
                              <td className={`px-4 py-3 text-sm ${style.textSecondary}`}>
                                {new Date(doc.uploadedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </td>
                              <td className="px-4 py-3 text-right">
                                <Button
                                  size="sm"
                                  onClick={() => handleViewDocument(doc)}
                                  className={`h-7 text-xs ${style.accentPrimary} ${style.accentHover} ${style.accentText}`}
                                >
                                  View
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Document Dialog */}
      <AddDocumentDialog
        open={isAddDocumentOpen}
        onClose={() => setIsAddDocumentOpen(false)}
        studentName={currentStudent?.name || ''}
      />

      {/* Document Viewer Overlay */}
      {viewerDocument && (
        <DocumentViewer
          document={viewerDocument}
          studentName={currentStudent?.name || ''}
          onClose={() => setViewerDocument(null)}
        />
      )}
    </div>
  );
}