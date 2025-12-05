import { FileText, MoreVertical, Eye, Download, Clock, CheckCircle2, XCircle, ExternalLink } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Document } from '../types';
import { useStyle } from './StyleProvider';

type DocumentCardGridProps = {
  documents: Document[];
  onPreview?: (doc: Document) => void;
  onOpenViewer?: (doc: Document) => void;
};

export default function DocumentCardGrid({ documents, onPreview, onOpenViewer }: DocumentCardGridProps) {
  const style = useStyle();
  
  const getStatusIcon = (doc: Document) => {
    const successColor = style.statusSuccess.replace('bg-', 'text-');
    const errorColor = style.statusError.replace('bg-', 'text-');
    const warningColor = style.statusWarning.replace('bg-', 'text-');
    
    if (doc.approvalStatus === 'approved') {
      return <CheckCircle2 className={`w-4 h-4 ${successColor}`} />;
    }
    if (doc.approvalStatus === 'rejected') {
      return <XCircle className={`w-4 h-4 ${errorColor}`} />;
    }
    if (doc.approvalStatus === 'pending') {
      return <Clock className={`w-4 h-4 ${warningColor}`} />;
    }
    return null;
  };

  const getValidityBadge = (status: string) => {
    switch (status) {
      case 'valid':
        return <Badge className={`${style.statusSuccess} hover:opacity-90 ${style.statusSuccessText} text-xs h-5`}>Valid</Badge>;
      case 'expiring_soon':
        return <Badge className={`${style.statusWarning} hover:opacity-90 ${style.statusWarningText} text-xs h-5`}>Expiring Soon</Badge>;
      case 'outdated':
        return <Badge className={`${style.statusError} hover:opacity-90 ${style.statusErrorText} text-xs h-5`}>Outdated</Badge>;
      default:
        return null;
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (documents.length === 0) {
    return (
      <div className={`flex items-center justify-center h-64 ${style.textSecondary}`}>
        <div className="text-center">
          <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No documents found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {documents.map((doc) => (
        <div
          key={doc.id}
          onClick={() => onOpenViewer?.(doc)}
          className={`${style.bgSecondary} ${style.borderRadius.card} border ${style.borderDefault} overflow-hidden ${style.borderHover} ${style.shadow.card} transition-all group flex flex-col cursor-pointer`}
          style={{ backdropFilter: style.backdropBlur }}
        >
          {/* Document Preview - Landscape Rectangle */}
          <div className={`relative aspect-[16/10] ${style.bgPrimary} flex items-center justify-center border-b ${style.borderDefault}`}>
            {/* Preview Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)`,
            }} />
            
            {/* File Icon */}
            <FileText className={`w-14 h-14 ${style.textAccent} opacity-50`} />
            
            {/* Quick Actions Overlay */}
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onPreview?.(doc)}
                className={`${style.bgSecondary} hover:opacity-80 ${style.textPrimary} h-8 w-8 p-0`}
              >
                <Eye className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className={`${style.bgSecondary} hover:opacity-80 ${style.textPrimary} h-8 w-8 p-0`}
              >
                <Download className="w-4 h-4" />
              </Button>
            </div>

            {/* Status Icon - Top Left */}
            <div className="absolute top-2 left-2">
              {getStatusIcon(doc)}
            </div>

            {/* Document Actions - Top Right */}
            <div className="absolute top-2 right-2 flex items-center gap-1 z-10">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    size="sm"
                    variant="ghost"
                    className={`h-6 w-6 p-0 ${style.textSecondary} hover:${style.textPrimary.replace('text-', '')} shrink-0`}
                  >
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className={`${style.bgSecondary} border ${style.borderDefault}`}>
                  <DropdownMenuItem className={style.textPrimary}>View</DropdownMenuItem>
                  <DropdownMenuItem className={style.textPrimary}>Download</DropdownMenuItem>
                  <DropdownMenuItem className={style.textPrimary}>Version History</DropdownMenuItem>
                  <DropdownMenuSeparator className={style.borderDefault} />
                  <DropdownMenuItem className={style.statusError.replace('bg-', 'text-')}>Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <Badge className={`${style.bgTertiary} ${style.textSecondary} text-xs border ${style.borderDefault}`}>
                v{doc.versionNumber}
              </Badge>
            </div>
          </div>

          {/* Document Info */}
          <div className="p-4 flex flex-col flex-1">
            {/* Header Row */}
            <div className="flex items-start justify-between gap-2 mb-3">
              <h3 className={`text-sm ${style.textPrimary} line-clamp-2 flex-1`} title={doc.filename}>
                {doc.filename}
              </h3>
            </div>

            {/* Metadata */}
            <div className="space-y-2.5 flex-1">
              <div className={`flex items-center gap-2 text-xs ${style.textSecondary}`}>
                <span>{doc.size}</span>
                <span>•</span>
                <span>{formatDate(doc.uploadedAt)}</span>
              </div>
              
              {/* Badges */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {getValidityBadge(doc.validityStatus)}
                {doc.isFinal && (
                  <Badge className={`${style.statusInfo} hover:opacity-90 ${style.statusInfoText} text-xs h-5`}>Final</Badge>
                )}
              </div>
            </div>

            {/* Footer - Uploader */}
            <div className={`pt-3 border-t ${style.borderDefault} mt-3`}>
              <p className={`text-xs ${style.textSecondary}`}>
                Uploaded by <span className={style.textSecondary}>{doc.uploaderName}</span>
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
