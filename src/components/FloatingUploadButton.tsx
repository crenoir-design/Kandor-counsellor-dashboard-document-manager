import { useState } from 'react';
import { Button } from './ui/button';
import AddDocumentDialog from './AddDocumentDialog';
import DocumentUploadIcon from './icons/DocumentUploadIcon';
import { useStyle } from './StyleProvider';

export default function FloatingUploadButton() {
  const style = useStyle();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsDialogOpen(true)}
        className={`fixed bottom-6 right-6 h-14 px-6 ${style.borderRadius.card} ${style.accentPrimary} ${style.accentHover} ${style.accentGlow} hover:shadow-lg transition-all hover:scale-105 border-2 ${style.borderDefault} z-50 flex items-center gap-3`}
        aria-label="Upload Document"
      >
        <DocumentUploadIcon className="w-5 h-5" />
        <span className={`font-medium ${style.accentText}`}>Upload Document</span>
      </Button>
      
      <AddDocumentDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />
    </>
  );
}