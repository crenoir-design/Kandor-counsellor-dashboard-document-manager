import { FileText, GraduationCap, DollarSign, ClipboardList, Trophy, CheckCircle2 } from 'lucide-react';
import { cn } from './ui/utils';
import { useStyle } from './StyleProvider';

type DocumentType = {
  id: string;
  label: string;
  count: number;
  icon: any;
  needsAction?: number;
  actionColor?: string;
};

type DocumentTypeSelectorProps = {
  selectedType: string;
  onSelectType: (typeId: string) => void;
};

export default function DocumentTypeSelector({ selectedType, onSelectType }: DocumentTypeSelectorProps) {
  const style = useStyle();
  
  const documentTypes: DocumentType[] = [
    {
      id: 'all',
      label: 'All Documents',
      count: 8,
      icon: FileText,
      needsAction: 3,
      actionColor: 'bg-amber-500',
    },
    {
      id: 'id',
      label: 'ID Documents',
      count: 2,
      icon: FileText,
      needsAction: 1,
      actionColor: 'bg-rose-500',
    },
    {
      id: 'academic',
      label: 'Academic',
      count: 2,
      icon: GraduationCap,
      needsAction: 1,
      actionColor: 'bg-amber-500',
    },
    {
      id: 'financial',
      label: 'Financial',
      count: 1,
      icon: DollarSign,
      needsAction: 1,
      actionColor: 'bg-rose-500',
    },
    {
      id: 'application',
      label: 'Application',
      count: 2,
      icon: ClipboardList,
      needsAction: 0,
    },
    {
      id: 'tests',
      label: 'Test Scores',
      count: 1,
      icon: Trophy,
      needsAction: 0,
    },
  ];

  return (
    <div className="space-y-1">
      {documentTypes.map((type) => {
        const Icon = type.icon;
        const isSelected = selectedType === type.id;

        return (
          <button
            key={type.id}
            onClick={() => onSelectType(type.id)}
            className={cn(
              `w-full flex items-center gap-3 px-3 py-2.5 ${style.borderRadius.button} transition-all text-left`,
              isSelected
                ? `bg-[#573B76]/20 ${style.textPrimary} border border-[#573B76]/50 ${style.shadow.hover}`
                : `${style.textSecondary} ${style.bgHover} border border-transparent hover:border-[#573B76]/20`
            )}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="flex-1 text-sm min-w-0 truncate">{type.label}</span>
            
            {/* Document Count */}
            <span className={cn(
              `text-xs px-2 py-0.5 rounded-full`,
              isSelected ? 'bg-[#573B76] text-white' : `${style.bgTertiary} ${style.textSecondary}`
            )}>
              {type.count}
            </span>

            {/* Action Indicator */}
            {type.needsAction && type.needsAction > 0 ? (
              <div className={cn('w-2 h-2 rounded-full shrink-0', type.actionColor)} />
            ) : (
              <div className="w-2 h-2 shrink-0" />
            )}
          </button>
        );
      })}
    </div>
  );
}