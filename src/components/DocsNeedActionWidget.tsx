import { useState, useRef } from 'react';
import { FileText, Shield, AlertCircle, ChevronDown, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import DocumentViewer from './DocumentViewer';
import { mockStudents, mockDocuments } from '../data/mockData';
import { Document } from '../types';
import { cn } from './ui/utils';
import { useStyle } from './StyleProvider';
import { CursorEffects } from './CursorEffects';
import { useCursorEffects } from './CursorEffectsProvider';
import { Select, SelectTrigger, SelectValue } from './ui/select';
import { Filter } from 'lucide-react';

type DocsNeedActionWidgetProps = {
  onOpenVault: (studentId: string) => void;
};

export default function DocsNeedActionWidget({ onOpenVault }: DocsNeedActionWidgetProps) {
  const style = useStyle();
  const { effectType } = useCursorEffects();

  // Get students with documents needing action
  const studentsWithActions = mockStudents.map(student => {
    const verificationDocs = mockDocuments.filter(
      doc => doc.verificationStatus === 'needs_verification'
    );
    const alertDocs = mockDocuments.filter(
      doc => doc.validityStatus === 'expiring_soon' || doc.validityStatus === 'expired' || doc.validityStatus === 'outdated'
    );
    return {
      ...student,
      verificationCount: verificationDocs.length,
      alertCount: alertDocs.length,
      verificationDocs,
      alertDocs,
    };
  }).filter(s => s.verificationCount > 0 || s.alertCount > 0);

  const [selectedStudent, setSelectedStudent] = useState<string | null>(
    studentsWithActions.length > 0 ? studentsWithActions[0].id : null
  );
  const [verifyDocument, setVerifyDocument] = useState<Document | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const selectedStudentData = selectedStudent 
    ? studentsWithActions.find(s => s.id === selectedStudent)
    : null;

  const totalVerification = studentsWithActions.reduce((acc, s) => acc + s.verificationCount, 0);
  const totalAlerts = studentsWithActions.reduce((acc, s) => acc + s.alertCount, 0);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getValidityBadge = (status: string) => {
    switch (status) {
      case 'valid':
        return <Badge variant="outline" className="bg-emerald-50 border-emerald-200/50 text-emerald-700 dark:bg-emerald-900/20 dark:border-emerald-700/30 dark:text-emerald-400 text-xs">Valid</Badge>;
      case 'expiring_soon':
        return <Badge variant="outline" className="bg-amber-50 border-amber-200/50 text-amber-700 dark:bg-amber-900/20 dark:border-amber-700/30 dark:text-amber-400 text-xs">Expiring Soon</Badge>;
      case 'outdated':
        return <Badge variant="outline" className="bg-rose-50 border-rose-200/50 text-rose-700 dark:bg-rose-900/20 dark:border-rose-700/30 dark:text-rose-400 text-xs">Outdated</Badge>;
      case 'expired':
        return <Badge variant="outline" className="bg-rose-50 border-rose-200/50 text-rose-700 dark:bg-rose-900/20 dark:border-rose-700/30 dark:text-rose-400 text-xs">Expired</Badge>;
      default:
        return null;
    }
  };

  return (
    <div 
      className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} ${style.shadow.card} overflow-hidden`}
      style={{ backdropFilter: style.backdropBlur }}
    >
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
            <div className={`w-10 h-10 ${style.borderRadius.card} ${style.accentOrange} flex items-center justify-center`}>
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <h2 className={`text-lg ${style.textPrimary}`}>Documents Requiring Action</h2>
            <Badge className={`bg-rose-100 text-rose-800 border border-rose-300 dark:${style.accentOrange} dark:${style.accentText}`}>
              {totalVerification + totalAlerts}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-900/20 dark:border-amber-700/30 dark:text-amber-400">
              {totalVerification} to verify
            </Badge>
            <Badge variant="outline" className="bg-rose-100 border-rose-300 text-rose-800 dark:bg-rose-900/20 dark:border-rose-700/30 dark:text-rose-400">
              {totalAlerts} alerts
            </Badge>
          </div>
          <ChevronDown className={cn(
            `w-5 h-5 ${style.textSecondary} transition-transform duration-200`,
            isCollapsed && "rotate-180"
          )} />
        </div>
      </button>

      {/* Content */}
      {!isCollapsed && (
        <div className={`border-t ${style.borderDefault} bg-gradient-to-br from-[#F9F7FB] to-[#F3F0F7] dark:bg-transparent`}>
          <div className="grid grid-cols-[280px_1fr] h-[600px]">
            {/* Left Panel - Students List */}
            <div className={`border-r ${style.borderDefault} flex flex-col bg-gradient-to-br from-[#FCFBFD] to-[#F8F6FA] dark:bg-transparent`}>
              <div className={`px-4 py-3 border-b ${style.borderDefault} bg-gradient-to-br from-[#F3F0F7] to-[#EDE8F3] dark:${style.bgTertiary}`}>
                <p className={`text-xs ${style.textSecondary} uppercase tracking-wider`}>
                  Students ({studentsWithActions.length})
                </p>
              </div>
              <ScrollArea className="flex-1">
                <div className="p-2 space-y-1">
                  {studentsWithActions.map((student) => (
                    <button
                      key={student.id}
                      onClick={() => setSelectedStudent(student.id)}
                      className={cn(
                        `w-full flex items-center gap-3 p-3 ${style.borderRadius.button} transition-all text-left`,
                        selectedStudent === student.id
                          ? `bg-gradient-to-br from-[#F3F0F7] to-[#EDE8F3] border border-[#B8AEC9] ${style.shadow.card} dark:${style.bgTertiary} dark:border-purple-500/50`
                          : `hover:bg-gradient-to-br hover:from-[#F9F7FB] hover:to-[#F3F0F7] hover:border-purple-300/30 border border-transparent active:from-[#F0ECF5] active:to-[#E8E3EF] dark:hover:${style.bgTertiary} dark:hover:border-purple-500/30`
                      )}
                    >
                      <Avatar className="w-9 h-9">
                        <AvatarImage src={student.photo} alt={student.name} />
                        <AvatarFallback className="bg-[#EDE8F3] dark:bg-purple-900 text-[#8B7BA3] dark:text-purple-300 text-xs">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${style.textPrimary} truncate`}>{student.name}</p>
                        <p className={`text-xs ${style.textSecondary}`}>{student.grade}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        {student.verificationCount > 0 && (
                          <div className={`text-xs px-1.5 py-0.5 ${style.borderRadius.input} bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400`}>
                            {student.verificationCount}
                          </div>
                        )}
                        {student.alertCount > 0 && (
                          <div className={`text-xs px-1.5 py-0.5 ${style.borderRadius.input} bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400`}>
                            {student.alertCount}
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Right Panel - Documents */}
            <div className="flex flex-col">
              {selectedStudentData ? (
                <>
                  <div className={`px-6 py-4 border-b ${style.borderDefault} bg-gradient-to-br from-[#F3F0F7] to-[#EDE8F3] dark:${style.bgTertiary}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={`text-sm ${style.textPrimary}`}>{selectedStudentData.name}'s Documents</h3>
                        <p className={`text-xs ${style.textSecondary} mt-0.5`}>
                          {selectedStudentData.verificationCount + selectedStudentData.alertCount} documents requiring action
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => onOpenVault(selectedStudentData.id)}
                        className={`${style.accentPrimary} ${style.accentHover} text-white ${style.borderRadius.button}`}
                      >
                        Open Vault
                      </Button>
                    </div>
                  </div>
                  
                  <ScrollArea className="flex-1">
                    <div className="p-6 space-y-6">
                      {/* Verification Documents */}
                      {selectedStudentData.verificationCount > 0 && (
                        <div>
                          <div className="flex items-center gap-2 mb-4">
                            <Shield className="w-4 h-4 text-amber-500" />
                            <h4 className={`text-sm ${style.textPrimary}`}>Pending Verification</h4>
                            <Badge variant="outline" className="bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-900/20 dark:border-amber-700/30 dark:text-amber-400 text-xs">
                              {selectedStudentData.verificationCount}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
                            {selectedStudentData.verificationDocs.map((doc) => (
                              <CursorEffects
                                key={doc.id}
                                enabled={effectType !== 'none'}
                                effectType={effectType}
                                className={`bg-gradient-to-br from-white to-gray-50/50 dark:${style.bgTertiary} ${style.borderRadius.card} border ${style.borderDefault} overflow-hidden ${style.shadow.card} ${style.shadow.hover} transition-all group`}
                              >
                                {/* Document Preview */}
                                <div className={`relative h-32 bg-white dark:${style.bgPrimary} flex items-center justify-center border-b ${style.borderDefault} overflow-hidden`}>
                                  {/* Purple gradient on hover */}
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#573B76]/10 via-[#573B76]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                  <FileText className="w-12 h-12 text-amber-500/40 relative z-10" />
                                  <div className="absolute top-2 right-2 z-10">
                                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                                  </div>
                                </div>

                                {/* Document Info */}
                                <div className="p-3">
                                  <h5 className={`text-sm ${style.textPrimary} line-clamp-2 mb-2`}>{doc.filename}</h5>
                                  
                                  <div className="flex items-center gap-2 text-xs mb-3">
                                    <Clock className={`w-3 h-3 ${style.textSecondary}`} />
                                    <span className={style.textSecondary}>{formatDate(doc.uploadedAt)}</span>
                                    <span className={style.textMuted}>•</span>
                                    <span className={style.textSecondary}>{doc.size}</span>
                                  </div>
                                  
                                  <div className="flex items-center gap-2 flex-wrap mb-3">
                                    {getValidityBadge(doc.validityStatus)}
                                    {doc.isFinal && (
                                      <Badge variant="outline" className="bg-blue-50 border-blue-200/50 text-blue-700 dark:bg-blue-900/20 dark:border-blue-700/30 dark:text-blue-400 text-xs">Final</Badge>
                                    )}
                                  </div>

                                  {/* Action Button */}
                                  <Button
                                    size="sm"
                                    onClick={() => setVerifyDocument(doc)}
                                    className={`w-full bg-amber-600 hover:bg-amber-700 text-white ${style.borderRadius.button} text-xs`}
                                  >
                                    <Shield className="w-3 h-3 mr-1.5" />
                                    Verify Document
                                  </Button>
                                </div>
                              </CursorEffects>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Alert Documents */}
                      {selectedStudentData.alertCount > 0 && (
                        <div>
                          <div className="flex items-center gap-2 mb-4">
                            <AlertTriangle className="w-4 h-4 text-rose-500" />
                            <h4 className={`text-sm ${style.textPrimary}`}>Alerts & Issues</h4>
                            <Badge variant="outline" className="bg-rose-100 border-rose-300 text-rose-800 dark:bg-rose-900/20 dark:border-rose-700/30 dark:text-rose-400 text-xs">
                              {selectedStudentData.alertCount}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
                            {selectedStudentData.alertDocs.map((doc) => (
                              <CursorEffects
                                key={doc.id}
                                enabled={effectType !== 'none'}
                                effectType={effectType}
                                className={`bg-gradient-to-br from-white to-gray-50/50 dark:${style.bgTertiary} ${style.borderRadius.card} border ${style.borderDefault} overflow-hidden ${style.shadow.card} ${style.shadow.hover} transition-all group`}
                              >
                                {/* Document Preview */}
                                <div className={`relative h-32 bg-white dark:${style.bgPrimary} flex items-center justify-center border-b ${style.borderDefault} overflow-hidden`}>
                                  {/* Purple gradient on hover */}
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#573B76]/10 via-[#573B76]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                  <FileText className="w-12 h-12 text-rose-500/40 relative z-10" />
                                  <div className="absolute top-2 right-2 z-10">
                                    <div className="w-2 h-2 bg-rose-500 rounded-full" />
                                  </div>
                                </div>

                                {/* Document Info */}
                                <div className="p-3">
                                  <h5 className={`text-sm ${style.textPrimary} line-clamp-2 mb-2`}>{doc.filename}</h5>
                                  
                                  <div className="flex items-center gap-2 text-xs mb-3">
                                    <Clock className={`w-3 h-3 ${style.textSecondary}`} />
                                    <span className={style.textSecondary}>{formatDate(doc.uploadedAt)}</span>
                                    <span className={style.textMuted}>•</span>
                                    <span className={style.textSecondary}>{doc.size}</span>
                                  </div>
                                  
                                  <div className="flex items-center gap-2 flex-wrap mb-3">
                                    {getValidityBadge(doc.validityStatus)}
                                    {doc.isFinal && (
                                      <Badge variant="outline" className="bg-blue-50 border-blue-200/50 text-blue-700 dark:bg-blue-900/20 dark:border-blue-700/30 dark:text-blue-400 text-xs">Final</Badge>
                                    )}
                                  </div>

                                  {/* Action Button */}
                                  <Button
                                    size="sm"
                                    onClick={() => setVerifyDocument(doc)}
                                    className={`w-full bg-rose-600 hover:bg-rose-700 text-white ${style.borderRadius.button} text-xs`}
                                  >
                                    <AlertTriangle className="w-3 h-3 mr-1.5" />
                                    Review Alert
                                  </Button>
                                </div>
                              </CursorEffects>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 ${style.borderRadius.card} ${style.bgTertiary} flex items-center justify-center`}>
                      <AlertCircle className={`w-8 h-8 ${style.textSecondary}`} />
                    </div>
                    <p className={`text-sm ${style.textPrimary} mb-1`}>No student selected</p>
                    <p className={`text-xs ${style.textSecondary}`}>
                      Select a student from the list to view their documents
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Verify Document Overlay */}
      {verifyDocument && selectedStudentData && (
        <DocumentViewer
          document={verifyDocument}
          studentName={selectedStudentData.name}
          onClose={() => setVerifyDocument(null)}
        />
      )}
    </div>
  );
}