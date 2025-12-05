import { ArrowLeft, AlertTriangle, CheckCircle2, FileText, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { mockStudents, mockDocuments } from '../data/mockData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useState } from 'react';
import DocumentUploadIcon from './icons/DocumentUploadIcon';
import { useStyle } from './StyleProvider';

type CompactStudentPanelProps = {
  studentId: string;
  onBack: () => void;
  onAddDocument: () => void;
};

export default function CompactStudentPanel({ studentId, onBack, onAddDocument }: CompactStudentPanelProps) {
  const style = useStyle();
  const student = mockStudents.find(s => s.id === studentId);
  const [recentUploadsFilter, setRecentUploadsFilter] = useState<string>('24h');
  
  if (!student) return null;

  const getReadinessColor = (readiness: number) => {
    if (readiness >= 90) return 'text-emerald-500';
    if (readiness >= 70) return 'text-amber-500';
    return 'text-rose-500';
  };

  const getReadinessBgColor = (readiness: number) => {
    if (readiness >= 90) return 'bg-emerald-500';
    if (readiness >= 70) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const getReadinessLabel = (readiness: number) => {
    if (readiness >= 90) return 'Excellent';
    if (readiness >= 70) return 'Good';
    return 'Needs Work';
  };

  // Filter recent uploads based on time filter
  const filterRecentUploadsByTime = () => {
    const now = new Date();
    return mockDocuments.filter(doc => {
      const uploadDate = new Date(doc.uploadedAt);
      const diffTime = now.getTime() - uploadDate.getTime();
      const diffHours = diffTime / (1000 * 60 * 60);
      const diffDays = diffHours / 24;
      
      if (recentUploadsFilter === '24h') return diffHours <= 24;
      if (recentUploadsFilter === '1w') return diffDays <= 7;
      if (recentUploadsFilter === '1m') return diffDays <= 30;
      return true;
    });
  };

  // Get recent uploads based on filter
  const recentUploads = filterRecentUploadsByTime()
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
    .slice(0, 4)
    .map((doc, index) => ({
      ...doc,
      isNew: index < 2, // First 2 are marked as new/unread by counselor
    }));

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

  // Count pending actions
  const pendingVerifications = mockDocuments.filter(d => d.verificationStatus === 'needs_verification').length;
  const pendingApprovals = mockDocuments.filter(d => d.approvalStatus === 'pending').length;

  return (
    <div className={`w-64 lg:w-72 ${style.bgTertiary} flex flex-col overflow-hidden relative`}>
      {/* Scroll Fade Gradient at Top */}
      <div className={`absolute top-[73px] left-0 right-0 h-8 bg-gradient-to-b ${style.bgTertiary.replace('bg-', 'from-')} to-transparent pointer-events-none z-10`} />
      
      {/* Back Button */}
      <div className={`p-4 border-b ${style.borderDefault}`}>
        <Button
          variant="ghost"
          onClick={onBack}
          className={`w-full justify-start gap-2 ${style.textSecondary} hover:${style.textPrimary} ${style.bgHover} ${style.borderRadius.button} transition-all duration-200`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
        {/* Student Profile */}
        <div className="space-y-4">
          <div className="flex flex-col items-center">
            <Avatar className="w-20 h-20 border-2 border-[#573B76]/30">
              <AvatarImage src={student.photo} alt={student.name} />
              <AvatarFallback className={`${style.accentPrimary}/20 ${style.textAccent}`}>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <h2 className={`mt-3 ${style.textPrimary}`}>{student.name}</h2>
            <p className={`text-xs ${style.textSecondary}`}>{student.grade}</p>
          </div>

          {/* Application Readiness */}
          <div className={`${style.bgSecondary} ${style.borderRadius.card} p-4 border ${style.borderDefault}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${style.textSecondary}`}>Application Readiness</span>
              <CheckCircle2 className={`w-4 h-4 ${getReadinessColor(student.readiness)}`} />
            </div>
            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className={`text-2xl ${getReadinessColor(student.readiness)}`}>{student.readiness}%</span>
                <span className={`text-xs ${getReadinessColor(student.readiness)}`}>{getReadinessLabel(student.readiness)}</span>
              </div>
              <div className={`h-2 ${style.bgPrimary} rounded-full overflow-hidden`}>
                <div 
                  className={`h-full transition-all ${getReadinessBgColor(student.readiness)}`}
                  style={{ width: `${student.readiness}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="space-y-3">
          <h3 className={`text-xs ${style.textSecondary} uppercase tracking-wider`}>Alerts</h3>
          <div className="space-y-2">
            <div className={`${style.bgSecondary} rounded-lg p-3 border border-amber-500/30`}>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className={`text-xs ${style.textPrimary}`}>Bank statement expiring in 7 days</p>
                  <p className={`text-xs ${style.textSecondary} mt-1`}>Due: Jan 28, 2024</p>
                </div>
              </div>
            </div>

            <div className={`${style.bgSecondary} rounded-lg p-3 border border-[#573B76]/30`}>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-purple-500 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className={`text-xs ${style.textPrimary}`}>1 document pending approval</p>
                </div>
              </div>
            </div>

            <div className={`${style.bgSecondary} rounded-lg p-3 border border-rose-500/30`}>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className={`text-xs ${style.textPrimary}`}>Passport verification mismatch</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Uploads */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className={`text-xs ${style.textSecondary} uppercase tracking-wider`}>Recent Uploads</h3>
            <Select value={recentUploadsFilter} onValueChange={setRecentUploadsFilter}>
              <SelectTrigger className={`w-auto h-auto px-0 py-0 bg-transparent border-0 text-xs ${style.textSecondary} hover:${style.textPrimary} gap-1`}>
                {recentUploadsFilter === '24h' ? '24 hours' : recentUploadsFilter === '1w' ? '1 week' : 'Past month'}
                <ChevronDown className="w-3 h-3" />
              </SelectTrigger>
              <SelectContent className={`${style.bgSecondary} border ${style.borderDefault} min-w-[120px]`}>
                <SelectItem value="24h" className="text-xs">24 hours</SelectItem>
                <SelectItem value="1w" className="text-xs">1 week</SelectItem>
                <SelectItem value="1m" className="text-xs">Past month</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            {recentUploads.map((doc) => (
              <div
                key={doc.id}
                className={`${style.bgSecondary} rounded-lg p-3 border ${style.borderDefault} hover:border-[#573B76]/50 transition-colors`}
              >
                <div className="flex items-start gap-2">
                  <FileText className="w-4 h-4 text-purple-500 mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs ${style.textPrimary} truncate`}>{doc.filename}</p>
                    <p className={`text-xs ${style.textSecondary} mt-1`}>{formatDate(doc.uploadedAt)}</p>
                  </div>
                  {doc.isNew && (
                    <div className="w-2 h-2 bg-emerald-500 rounded-full shrink-0 mt-1" title="New" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Fade Gradient at Bottom */}
      <div className={`absolute bottom-[97px] left-0 right-0 h-16 bg-gradient-to-t ${style.bgTertiary.replace('bg-', 'from-')} ${style.bgTertiary.replace('bg-', 'via-')}/80 to-transparent pointer-events-none z-10`} />

      {/* Sticky Add Document Button */}
      <div className={`p-4 pt-4 border-t ${style.borderDefault} ${style.bgTertiary}`}>
        <Button
          onClick={onAddDocument}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg hover:shadow-xl transition-all rounded-full h-12"
          style={{
            boxShadow: '0 4px 20px rgba(147, 51, 234, 0.4)'
          }}
        >
          <DocumentUploadIcon className="w-5 h-5 mr-2" />
          Upload Documents
        </Button>
      </div>
    </div>
  );
}