import { useState } from 'react';
import { Search } from 'lucide-react';
import DocumentRow from './DocumentRow';
import { Document } from '../types';
import { Checkbox } from './ui/checkbox';
import { useStyle } from './StyleProvider';

type DocumentListProps = {
  documents: Document[];
  selectedDocIds: string[];
  onSelectDoc: (docId: string, selected: boolean) => void;
  onSelectAll: (selected: boolean) => void;
};

export default function DocumentList({
  documents,
  selectedDocIds,
  onSelectDoc,
  onSelectAll,
}: DocumentListProps) {
  const style = useStyle();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDocuments = documents.filter((doc) =>
    doc.filename.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const allSelected = filteredDocuments.length > 0 && 
    filteredDocuments.every((doc) => selectedDocIds.includes(doc.id));

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Search Bar */}
      <div className={`sticky top-0 z-10 ${style.bgPrimary} border-b ${style.borderDefault} p-4`}>
        <div className="flex items-center gap-4">
          <Checkbox
            checked={allSelected}
            onCheckedChange={(checked) => onSelectAll(checked === true)}
            className={`border ${style.borderDefault}`}
          />
          <div className="relative flex-1 max-w-xl">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${style.textSecondary}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documents..."
              className={`w-full ${style.bgSecondary} ${style.textPrimary} ${style.borderRadius.input} pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all border ${style.borderDefault}`}
            />
          </div>
          <div className={`text-sm ${style.textSecondary}`}>
            {filteredDocuments.length} documents
          </div>
        </div>
      </div>

      {/* Document Rows */}
      <div className="p-4 space-y-2">
        {filteredDocuments.map((doc) => (
          <DocumentRow
            key={doc.id}
            document={doc}
            isSelected={selectedDocIds.includes(doc.id)}
            onSelect={(selected) => onSelectDoc(doc.id, selected)}
          />
        ))}
      </div>
    </div>
  );
}