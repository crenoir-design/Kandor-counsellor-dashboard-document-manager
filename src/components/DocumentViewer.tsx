import { useState } from 'react';
import { X, Download, History, MessageSquare, AlertCircle, FileText, Calendar, User, Clock, CheckCircle, XCircle, ZoomIn, ZoomOut, RotateCw, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { Alert, AlertDescription } from './ui/alert';
import { Document } from '../types';
import { cn } from './ui/utils';
import { toast } from 'sonner@2.0.3';
import { useStyle } from './StyleProvider';
import { ApprovalCelebration } from './ApprovalCelebration';
import { RejectionModal } from './RejectionModal';

type DocumentViewerProps = {
  document: Document;
  studentName: string;
  onClose: () => void;
};

export default function DocumentViewer({ document, studentName, onClose }: DocumentViewerProps) {
  const style = useStyle();
  const [showVersions, setShowVersions] = useState(false);
  const [showMessageDialog, setShowMessageDialog] = useState(false);
  const [message, setMessage] = useState(`Hey ${studentName},\\n\\nThis is regarding your ${document.filename}.\\n\\n`);
  const [selectedVersion, setSelectedVersion] = useState(document.versionNumber);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);

  // Mock version history with approval status
  const versions = [
    { 
      version: 3, 
      uploadedAt: '2024-01-18', 
      uploaderName: 'Sarah Chen',
      changes: 'Updated address information',
      size: '2.4 MB',
      approvalStatus: 'pending' as const
    },
    { 
      version: 2, 
      uploadedAt: '2024-01-10', 
      uploaderName: 'Sarah Chen',
      changes: 'Added signature',
      size: '2.3 MB',
      approvalStatus: 'approved' as const
    },
    { 
      version: 1, 
      uploadedAt: '2024-01-05', 
      uploaderName: 'Parent - John Chen',
      changes: 'Initial upload',
      size: '2.2 MB',
      approvalStatus: 'rejected' as const
    },
  ];

  // Check if document has alerts
  const hasAlert = document.validityStatus === 'expiring_soon' || 
                    document.validityStatus === 'outdated' || 
                    document.validityStatus === 'expired';
  
  const needsVerification = document.verificationStatus === 'needs_verification';

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Calculate expiry date if relevant (e.g., 90 days from upload for bank statements)
  const getExpiryDate = () => {
    if (document.category === 'financial' || document.validityStatus === 'expiring_soon') {
      const uploadDate = new Date(document.uploadedAt);
      const expiryDate = new Date(uploadDate);
      expiryDate.setDate(expiryDate.getDate() + 90);
      return expiryDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    }
    return null;
  };

  const getValidityBadge = (status: string) => {
    switch (status) {
      case 'valid':
        return <Badge className={`${style.statusSuccess} ${style.statusSuccessText} text-xs`}>Valid</Badge>;
      case 'expiring_soon':
        return <Badge className={`${style.statusWarning} ${style.statusWarningText} text-xs`}>Expiring Soon</Badge>;
      case 'outdated':
        return <Badge className={`${style.statusError} ${style.statusErrorText} text-xs`}>Outdated</Badge>;
      default:
        return null;
    }
  };

  const handleSendMessage = () => {
    // In a real app, this would send the message via API
    console.log('Sending message:', message);
    toast.success('Message sent to student');
    setMessage(`Hey ${studentName},\n\nThis is regarding your ${document.filename}.\n\n`);
    setShowMessageDialog(false);
  };

  const handleApprove = () => {
    setShowCelebration(true);
  };

  const handleReject = () => {
    setShowRejectionModal(true);
  };

  const handleRejectionConfirm = (reason: string, message: string) => {
    toast.error(`Document rejected: ${reason}`);
    console.log('Rejection reason:', reason);
    console.log('Message to student:', message);
    setShowRejectionModal(false);
    // In a real app, this would update the document status and send the message
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div 
          className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} ${style.shadow.modal} w-full max-w-7xl h-[90vh] flex flex-col overflow-hidden`}
          style={{
            backdropFilter: style.backdropBlur ? 'blur(12px)' : undefined,
          }}
        >
          {/* Header - Compact */}
          <div className={`flex items-center justify-between px-4 py-3 border-b ${style.borderDefault} ${style.bgTertiary}`}>
            <div className="flex-1 min-w-0">
              <h2 className={`text-base ${style.textPrimary} truncate`}>{document.filename}</h2>
            </div>

            <div className="flex items-center gap-2 ml-4">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShowMessageDialog(true)}
                className={`${style.textSecondary} hover:${style.textPrimary} transition-colors h-8 px-3`}
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                <span className="hidden sm:inline">Message</span>
              </Button>

              <Button
                size="sm"
                variant="ghost"
                className={`${style.textSecondary} hover:${style.textPrimary} transition-colors h-8 px-3`}
              >
                <Download className="w-3.5 h-3.5 mr-1.5" />
                <span className="hidden sm:inline">Download</span>
              </Button>

              <Button
                size="sm"
                variant="ghost"
                onClick={onClose}
                className={`${style.textSecondary} hover:${style.textPrimary} transition-colors h-8 w-8 p-0`}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Left Sidebar - Tools & Alerts */}
            <div className={`w-64 border-r ${style.borderDefault} flex flex-col overflow-hidden ${style.bgTertiary}`}>
              <div className={`p-3 border-b ${style.borderDefault}`}>
                <h3 className={`text-xs ${style.textSecondary} uppercase tracking-wider`}>Document Tools</h3>
              </div>
              
              <ScrollArea className="flex-1 p-3">
                <div className="space-y-3">
                  {/* Alerts Section */}
                  {hasAlert && (
                    <Alert className={`${style.statusWarning} bg-opacity-10 border ${style.borderDefault}`}>
                      <AlertCircle className={`h-4 w-4 ${style.statusWarning.replace('bg-', 'text-')}`} />
                      <AlertDescription className={`text-xs ${style.textPrimary}`}>
                        {document.validityStatus === 'expiring_soon' && 'This document is expiring soon'}
                        {document.validityStatus === 'outdated' && 'This document is outdated'}
                        {document.validityStatus === 'expired' && 'This document has expired'}
                      </AlertDescription>
                    </Alert>
                  )}

                  {needsVerification && (
                    <Alert className={`${style.statusInfo} bg-opacity-10 border ${style.borderDefault}`}>
                      <AlertCircle className={`h-4 w-4 ${style.statusInfo.replace('bg-', 'text-')}`} />
                      <AlertDescription className={`text-xs ${style.textPrimary}`}>
                        This document needs verification
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Zoom Controls */}
                  <div className="space-y-2">
                    <p className={`text-xs ${style.textSecondary}`}>Zoom</p>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
                        className={`flex-1 h-8 ${style.textSecondary} hover:${style.textPrimary} transition-colors`}
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </Button>
                      <span className={`text-xs ${style.textPrimary} w-12 text-center`}>{zoomLevel}%</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}
                        className={`flex-1 h-8 ${style.textSecondary} hover:${style.textPrimary} transition-colors`}
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* Page Navigation */}
                  <div className="space-y-2">
                    <p className={`text-xs ${style.textSecondary}`}>Page</p>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className={`flex-1 h-8 ${style.textSecondary} hover:${style.textPrimary} transition-colors`}
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </Button>
                      <span className={`text-xs ${style.textPrimary} w-12 text-center`}>1 / 1</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className={`flex-1 h-8 ${style.textSecondary} hover:${style.textPrimary} transition-colors`}
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* View Controls */}
                  <div className="space-y-2">
                    <p className={`text-xs ${style.textSecondary}`}>View</p>
                    <Button
                      size="sm"
                      variant="ghost"
                      className={`w-full h-8 ${style.textSecondary} hover:${style.textPrimary} transition-colors justify-start`}
                    >
                      <RotateCw className="w-3.5 h-3.5 mr-2" />
                      Rotate
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className={`w-full h-8 ${style.textSecondary} hover:${style.textPrimary} transition-colors justify-start`}
                    >
                      <Maximize2 className="w-3.5 h-3.5 mr-2" />
                      Fullscreen
                    </Button>
                  </div>
                </div>
              </ScrollArea>
            </div>

            {/* Main Content - Document Preview */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Document Viewer */}
              <div className={`flex-1 ${style.bgPrimary} flex items-center justify-center p-6 overflow-auto`}>
                <div 
                  className="bg-white rounded-lg shadow-2xl w-full max-w-4xl aspect-[8.5/11] flex items-center justify-center transition-transform"
                  style={{ transform: `scale(${zoomLevel / 100})` }}
                >
                  <div className="text-center text-gray-500">
                    <FileText className="w-24 h-24 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">Document Preview</p>
                    <p className="text-sm mt-2">PDF Viewer would render here</p>
                  </div>
                </div>
              </div>

              {/* Sticky Approve/Reject Buttons for Verification */}
              {needsVerification && (
                <div className={`sticky bottom-0 p-4 border-t ${style.borderDefault} ${style.bgTertiary} flex items-center gap-3`}>
                  <Button
                    size="lg"
                    onClick={handleReject}
                    className={`flex-1 h-11 ${style.statusError} ${style.statusErrorText} hover:opacity-90 transition-opacity`}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button
                    size="lg"
                    onClick={handleApprove}
                    className={`flex-1 h-11 ${style.statusSuccess} ${style.statusSuccessText} hover:opacity-90 transition-opacity`}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                </div>
              )}
            </div>

            {/* Right Sidebar - Info & Versions (Narrower) */}
            <div className={`w-72 border-l ${style.borderDefault} flex flex-col overflow-hidden ${style.bgTertiary}`}>
              {/* Tabs */}
              <div className={`flex border-b ${style.borderDefault}`}>
                <button
                  onClick={() => setShowVersions(false)}
                  className={cn(
                    `flex-1 px-3 py-2.5 text-xs transition-colors`,
                    !showVersions
                      ? `${style.bgSecondary} ${style.textPrimary} border-b-2 border-b-purple-500`
                      : `${style.textSecondary} hover:${style.textPrimary}`
                  )}
                >
                  Information
                </button>
                <button
                  onClick={() => setShowVersions(true)}
                  className={cn(
                    `flex-1 px-3 py-2.5 text-xs transition-colors`,
                    showVersions
                      ? `${style.bgSecondary} ${style.textPrimary} border-b-2 border-b-purple-500`
                      : `${style.textSecondary} hover:${style.textPrimary}`
                  )}
                >
                  Versions ({versions.length})
                </button>
              </div>

              <ScrollArea className="flex-1 p-3">
                {!showVersions ? (
                  /* Information Tab */
                  <div className="space-y-4">
                    {/* Status & Validity */}
                    <div>
                      <h3 className={`text-xs ${style.textSecondary} uppercase tracking-wider mb-2`}>Status</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {getValidityBadge(document.validityStatus)}
                        {document.isFinal && (
                          <Badge className={`${style.statusInfo} ${style.statusInfoText} text-xs`}>Final</Badge>
                        )}
                        <Badge className={`${style.bgSecondary} ${style.textSecondary} text-xs border ${style.borderDefault}`}>
                          v{document.versionNumber}
                        </Badge>
                      </div>
                    </div>

                    {/* Document Details */}
                    <div>
                      <h3 className={`text-xs ${style.textSecondary} uppercase tracking-wider mb-2`}>Details</h3>
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <User className={`w-3.5 h-3.5 ${style.textSecondary} mt-0.5 shrink-0`} />
                          <div className="flex-1 min-w-0">
                            <p className={`text-xs ${style.textSecondary}`}>Student</p>
                            <p className={`text-xs ${style.textPrimary} truncate`}>{studentName}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Calendar className={`w-3.5 h-3.5 ${style.textSecondary} mt-0.5 shrink-0`} />
                          <div className="flex-1">
                            <p className={`text-xs ${style.textSecondary}`}>Uploaded</p>
                            <p className={`text-xs ${style.textPrimary}`}>{formatDate(document.uploadedAt)}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <User className={`w-3.5 h-3.5 ${style.textSecondary} mt-0.5 shrink-0`} />
                          <div className="flex-1 min-w-0">
                            <p className={`text-xs ${style.textSecondary}`}>Uploaded by</p>
                            <p className={`text-xs ${style.textPrimary} truncate`}>{document.uploaderName}</p>
                          </div>
                        </div>

                        {getExpiryDate() && (
                          <div className="flex items-start gap-2">
                            <AlertCircle className={`w-3.5 h-3.5 text-orange-500 mt-0.5 shrink-0`} />
                            <div className="flex-1">
                              <p className={`text-xs ${style.textSecondary}`}>Expires</p>
                              <p className={`text-xs text-orange-500`}>{getExpiryDate()}</p>
                            </div>
                          </div>
                        )}

                        <div className="flex items-start gap-2">
                          <FileText className={`w-3.5 h-3.5 ${style.textSecondary} mt-0.5 shrink-0`} />
                          <div className="flex-1">
                            <p className={`text-xs ${style.textSecondary}`}>File Size</p>
                            <p className={`text-xs ${style.textPrimary}`}>{document.size}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <FileText className={`w-3.5 h-3.5 ${style.textSecondary} mt-0.5 shrink-0`} />
                          <div className="flex-1">
                            <p className={`text-xs ${style.textSecondary}`}>Category</p>
                            <p className={`text-xs ${style.textPrimary} capitalize`}>{document.category}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Approval Status */}
                    {document.approvalStatus && (
                      <div>
                        <h3 className={`text-xs ${style.textSecondary} uppercase tracking-wider mb-2`}>Approval</h3>
                        <div className={`${style.bgSecondary} ${style.borderRadius.button} p-2.5 border ${style.borderDefault}`}>
                          <div className="flex items-center gap-2 mb-1.5">
                            {document.approvalStatus === 'approved' && (
                              <Badge className={`${style.statusSuccess} ${style.statusSuccessText} text-xs`}>Approved</Badge>
                            )}
                            {document.approvalStatus === 'pending' && (
                              <Badge className={`${style.statusWarning} ${style.statusWarningText} text-xs`}>Pending</Badge>
                            )}
                            {document.approvalStatus === 'rejected' && (
                              <Badge className={`${style.statusError} ${style.statusErrorText} text-xs`}>Rejected</Badge>
                            )}
                          </div>
                          <p className={`text-xs ${style.textSecondary}`}>
                            {document.approvalStatus === 'approved' && 'This document has been approved.'}
                            {document.approvalStatus === 'pending' && 'Awaiting counselor approval.'}
                            {document.approvalStatus === 'rejected' && 'This document was rejected.'}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Version History Tab */
                  <div className="space-y-2">
                    <h3 className={`text-xs ${style.textSecondary} uppercase tracking-wider mb-2`}>Version History</h3>
                    {versions.map((version) => (
                      <button
                        key={version.version}
                        onClick={() => setSelectedVersion(version.version)}
                        className={cn(
                          `w-full text-left ${style.bgSecondary} ${style.borderRadius.button} p-2.5 border transition-all`,
                          selectedVersion === version.version
                            ? `border-[#573B76] ${style.shadow.hover}`
                            : `${style.borderDefault} hover:border-[#B8AEC9]`
                        )}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <Badge className={`${style.bgTertiary} ${style.textSecondary} text-xs border ${style.borderDefault}`}>
                            v{version.version}
                          </Badge>
                          {version.version === document.versionNumber && (
                            <Badge className="bg-[#573B76] text-white text-xs">Current</Badge>
                          )}
                        </div>
                        <p className={`text-xs ${style.textPrimary} mb-1`}>{version.changes}</p>
                        <div className={`flex items-center gap-1.5 text-xs ${style.textSecondary}`}>
                          <Clock className="w-3 h-3" />
                          <span>{formatDateTime(version.uploadedAt)}</span>
                        </div>
                        <p className={`text-xs ${style.textSecondary} mt-1`}>
                          by {version.uploaderName} • {version.size}
                        </p>
                        {/* Approval Status Badge */}
                        {version.approvalStatus && (
                          <div className="mt-2">
                            {version.approvalStatus === 'approved' && (
                              <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300 dark:bg-emerald-900/20 dark:border-emerald-700 dark:text-emerald-400 text-xs">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Approved
                              </Badge>
                            )}
                            {version.approvalStatus === 'rejected' && (
                              <Badge className="bg-rose-100 text-rose-700 border border-rose-300 dark:bg-rose-900/20 dark:border-rose-700 dark:text-rose-400 text-xs">
                                <XCircle className="w-3 h-3 mr-1" />
                                Rejected
                              </Badge>
                            )}
                            {version.approvalStatus === 'pending' && (
                              <Badge className="bg-amber-100 text-amber-700 border border-amber-300 dark:bg-amber-900/20 dark:border-amber-700 dark:text-amber-400 text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                Pending
                              </Badge>
                            )}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </div>
          </div>
        </div>
      </div>

      {/* Message Student Dialog - Email Style */}
      <Dialog open={showMessageDialog} onOpenChange={setShowMessageDialog}>
        <DialogContent className={`${style.bgSecondary} border ${style.borderDefault} ${style.shadow.modal} max-w-2xl`}>
          <DialogHeader>
            <DialogTitle className={`${style.textPrimary} flex items-center gap-2`}>
              <MessageSquare className="w-5 h-5" />
              Message Student
            </DialogTitle>
            <DialogDescription className={`text-sm ${style.textSecondary}`}>
              To: {studentName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            {/* Attached Document Pill */}
            <div>
              <label className={`text-xs ${style.textSecondary} mb-2 block`}>Attached Document</label>
              <div className={`inline-flex items-center gap-2 ${style.bgTertiary} border ${style.borderDefault} ${style.borderRadius.input} px-3 py-1.5`}>
                <FileText className="w-3.5 h-3.5 text-purple-500" />
                <span className={`text-sm ${style.textPrimary}`}>{document.filename}</span>
              </div>
            </div>

            <div>
              <label className={`text-xs ${style.textSecondary} mb-2 block`}>Message</label>
              <Textarea
                placeholder="Type your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${style.bgTertiary} border ${style.borderDefault} ${style.textPrimary} min-h-40`}
              />
            </div>
            <div className="flex items-center gap-2 justify-end">
              <Button
                variant="ghost"
                onClick={() => setShowMessageDialog(false)}
                className={`${style.textSecondary} hover:${style.textPrimary} transition-colors`}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                className="bg-[#573B76] hover:bg-[#6B4A8F] text-white transition-colors"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Approval Celebration */}
      <ApprovalCelebration 
        open={showCelebration} 
        onOpenChange={setShowCelebration}
        documentName={document.filename}
      />

      {/* Rejection Modal */}
      <RejectionModal 
        open={showRejectionModal} 
        onOpenChange={setShowRejectionModal} 
        onConfirm={handleRejectionConfirm}
        documentName={document.filename}
        studentName={studentName}
      />
    </>
  );
}