import { Search, Bell, Settings } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useStyle } from './StyleProvider';

type TopSearchBarProps = {
  searchQuery: string;
  onSearchChange: (query: string) => void;
};

export default function TopSearchBar({ searchQuery, onSearchChange }: TopSearchBarProps) {
  const style = useStyle();
  
  return (
    <div 
      className={`sticky top-0 z-10 ${style.bgSecondary} border-b ${style.borderDefault} px-6 py-4 ${style.shadow.card}`}
      style={{ backdropFilter: style.backdropBlur }}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${style.textSecondary}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by name, course, or document type..."
              className={`w-full ${style.bgTertiary} ${style.textPrimary} ${style.borderRadius.input} pl-12 pr-6 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all border ${style.borderDefault} placeholder:${style.textSecondary}`}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className={`p-2.5 ${style.borderRadius.button} ${style.bgTertiary} border ${style.borderDefault} ${style.bgHover} transition-all relative ${style.shadow.button}`}>
            <Bell className={`w-5 h-5 ${style.textSecondary}`} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-500 rounded-full ring-2 ring-white dark:ring-gray-900"></span>
          </button>
          <button className={`p-2.5 ${style.borderRadius.button} ${style.bgTertiary} border ${style.borderDefault} ${style.bgHover} transition-all ${style.shadow.button}`}>
            <Settings className={`w-5 h-5 ${style.textSecondary}`} />
          </button>
          <Avatar className="w-10 h-10 border-2 border-[#573B76]/30">
            <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" />
            <AvatarFallback className="bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300">AN</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}
