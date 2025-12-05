import { useState } from 'react';
import { Upload, FileText, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import { useStyle } from './StyleProvider';

type AddDocumentDialogProps = {
  open: boolean;
  onClose: () => void;
  studentName: string;
};

export default function AddDocumentDialog({ open, onClose, studentName }: AddDocumentDialogProps) {
  const style = useStyle();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documentType, setDocumentType] = useState('');
  const [documentCategory, setDocumentCategory] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleUpload = () => {
    if (!selectedFile || !documentType || !documentCategory) {
      toast.error('Please fill all required fields');
      return;
    }

    const statusText = needsVerification ? 'and marked for verification' : '';
    toast.success(`${selectedFile.name} uploaded successfully ${statusText}`);
    setSelectedFile(null);
    setDocumentType('');
    setDocumentCategory('');
    setNeedsVerification(false);
    onClose();
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className={`${style.bgSecondary} border ${style.borderDefault} ${style.textPrimary} max-w-2xl ${style.shadow.modal}`} style={{ backdropFilter: style.backdropBlur }}>
        <DialogHeader>
          <DialogTitle className={style.textPrimary}>Add Document for {studentName}</DialogTitle>
          <DialogDescription className={style.textSecondary}>
            Upload a new document to the student's vault. Ensure all documents are properly labeled and meet university requirements.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* File Upload Area */}
          <div className="space-y-2">
            <Label className={style.textPrimary}>Document File *</Label>
            {!selectedFile ? (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`border-2 border-dashed ${style.borderRadius.card} p-8 text-center transition-colors ${
                  isDragging
                    ? `border-[#573B76] ${style.accentPrimary}/20`
                    : `${style.borderDefault} hover:border-[#573B76]/50`
                }`}
              >
                <Upload className={`w-12 h-12 mx-auto mb-4 ${style.textSecondary}`} />
                <p className={`text-sm ${style.textPrimary} mb-2`}>
                  Drag and drop your file here, or click to browse
                </p>
                <p className={`text-xs ${style.textMuted} mb-4`}>
                  Supported formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB)
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className={`${style.bgTertiary} border ${style.borderDefault} hover:${style.bgSecondary.replace('bg-', '')} ${style.textPrimary}`}
                  onClick={() => document.getElementById('file-upload')?.click()}
                >
                  Browse Files
                </Button>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />
              </div>
            ) : (
              <div className={`${style.bgTertiary} border ${style.borderDefault} ${style.borderRadius.card} p-4 flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${style.accentPrimary}/20 ${style.borderRadius.card} flex items-center justify-center`}>
                    <FileText className={`w-5 h-5 ${style.textAccent}`} />
                  </div>
                  <div>
                    <p className={`text-sm ${style.textPrimary}`}>{selectedFile.name}</p>
                    <p className={`text-xs ${style.textSecondary}`}>
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleRemoveFile}
                  className={`${style.textSecondary} hover:${style.textPrimary.replace('text-', '')}`}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>

          {/* Document Type */}
          <div className="space-y-2">
            <Label className={style.textPrimary}>Document Type *</Label>
            <Select value={documentType} onValueChange={setDocumentType}>
              <SelectTrigger className={`${style.bgTertiary} border ${style.borderDefault} ${style.textPrimary}`}>
                <SelectValue placeholder="Select document type" />
              </SelectTrigger>
              <SelectContent className={`${style.bgSecondary} border ${style.borderDefault}`}>
                <SelectItem value="passport">Passport</SelectItem>
                <SelectItem value="transcript">Transcript</SelectItem>
                <SelectItem value="bank_statement">Bank Statement</SelectItem>
                <SelectItem value="lor">Letter of Recommendation</SelectItem>
                <SelectItem value="sop">Statement of Purpose</SelectItem>
                <SelectItem value="test_score">Test Score</SelectItem>
                <SelectItem value="birth_certificate">Birth Certificate</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Document Category */}
          <div className="space-y-2">
            <Label className={style.textPrimary}>Category *</Label>
            <Select value={documentCategory} onValueChange={setDocumentCategory}>
              <SelectTrigger className={`${style.bgTertiary} border ${style.borderDefault} ${style.textPrimary}`}>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className={`${style.bgSecondary} border ${style.borderDefault}`}>
                <SelectItem value="id">ID Documents</SelectItem>
                <SelectItem value="academic">Academic</SelectItem>
                <SelectItem value="financial">Financial</SelectItem>
                <SelectItem value="application">Application</SelectItem>
                <SelectItem value="tests">Test Scores</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Needs Verification Checkbox */}
          <div className="flex items-center gap-2 py-1">
            <Checkbox 
              id="needs-verification" 
              checked={needsVerification}
              onCheckedChange={(checked) => setNeedsVerification(checked as boolean)}
            />
            <label htmlFor="needs-verification" className={`text-sm ${style.textPrimary} cursor-pointer`}>
              Needs Verification
            </label>
          </div>

          {/* Notes (Optional) */}
          <div className="space-y-2">
            <Label className={style.textPrimary}>Notes (Optional)</Label>
            <Input
              placeholder="Add any notes about this document..."
              className={`${style.bgTertiary} border ${style.borderDefault} ${style.textPrimary}`}
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            onClick={onClose}
            className={`${style.textSecondary} hover:${style.textPrimary.replace('text-', '')}`}
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            className={`${style.accentPrimary} ${style.accentHover} ${style.accentText}`}
            disabled={!selectedFile || !documentType || !documentCategory}
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Document
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}