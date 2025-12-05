import { Upload } from 'lucide-react';

export default function DocumentUploadIcon({ className }: { className?: string }) {
  return (
    <Upload className={className} strokeWidth={2.5} />
  );
}