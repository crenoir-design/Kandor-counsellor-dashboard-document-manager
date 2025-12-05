/**
 * AdvancedFilters Component
 * 
 * Provides advanced filtering capabilities with:
 * - Multiple filter criteria
 * - Save/restore filter presets
 * - Quick filter toggles
 * - Filter summary badges
 */

import { useState, useEffect } from 'react';
import { Filter, X, Save, Star, Trash2, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Checkbox } from './ui/checkbox';
import { useStyle } from './StyleProvider';
import { motion, AnimatePresence } from 'motion/react';

export interface FilterPreset {
  id: string;
  name: string;
  filters: FilterState;
  isFavorite: boolean;
}

export interface FilterState {
  status?: string[];
  category?: string[];
  dateRange?: {
    from?: string;
    to?: string;
  };
  uploaderType?: string[];
  validityStatus?: string[];
  approvalStatus?: string[];
  tags?: string[];
}

interface AdvancedFiltersProps {
  onFilterChange: (filters: FilterState) => void;
  availableFilters?: {
    statuses?: string[];
    categories?: string[];
    uploaderTypes?: string[];
    validityStatuses?: string[];
    approvalStatuses?: string[];
  };
}

const DEFAULT_FILTERS = {
  statuses: ['approved', 'pending', 'rejected'],
  categories: ['academic', 'financial', 'personal', 'medical', 'legal'],
  uploaderTypes: ['student', 'parent', 'counselor'],
  validityStatuses: ['valid', 'expiring_soon', 'outdated', 'expired'],
  approvalStatuses: ['approved', 'pending', 'rejected', 'needs_verification'],
};

export default function AdvancedFilters({ 
  onFilterChange, 
  availableFilters = DEFAULT_FILTERS 
}: AdvancedFiltersProps) {
  const style = useStyle();
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({});
  const [presets, setPresets] = useState<FilterPreset[]>([]);
  const [newPresetName, setNewPresetName] = useState('');
  const [showPresetInput, setShowPresetInput] = useState(false);

  // Load saved presets from localStorage
  useEffect(() => {
    const savedPresets = localStorage.getItem('filterPresets');
    if (savedPresets) {
      try {
        setPresets(JSON.parse(savedPresets));
      } catch (error) {
        console.error('Failed to load filter presets:', error);
      }
    }
  }, []);

  // Save presets to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('filterPresets', JSON.stringify(presets));
  }, [presets]);

  const updateFilter = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const toggleArrayFilter = (key: keyof FilterState, value: string) => {
    const currentArray = (filters[key] as string[]) || [];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(v => v !== value)
      : [...currentArray, value];
    
    updateFilter(key, newArray.length > 0 ? newArray : undefined);
  };

  const clearAllFilters = () => {
    setFilters({});
    onFilterChange({});
  };

  const savePreset = () => {
    if (!newPresetName.trim()) return;

    const newPreset: FilterPreset = {
      id: Date.now().toString(),
      name: newPresetName.trim(),
      filters: { ...filters },
      isFavorite: false,
    };

    setPresets([...presets, newPreset]);
    setNewPresetName('');
    setShowPresetInput(false);
  };

  const loadPreset = (preset: FilterPreset) => {
    setFilters(preset.filters);
    onFilterChange(preset.filters);
    setIsOpen(false);
  };

  const deletePreset = (id: string) => {
    setPresets(presets.filter(p => p.id !== id));
  };

  const togglePresetFavorite = (id: string) => {
    setPresets(presets.map(p => 
      p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
    ));
  };

  // Count active filters
  const activeFilterCount = Object.values(filters).filter(v => {
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === 'object') return Object.values(v).some(val => val);
    return v !== undefined;
  }).length;

  return (
    <div className="relative">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`
              ${style.bgSecondary} 
              border ${style.borderDefault} 
              ${style.textPrimary}
              ${style.borderRadius.button}
              hover:border-purple-500
              transition-all
              relative
            `}
          >
            <Filter className="w-4 h-4 mr-2" />
            Advanced Filters
            {activeFilterCount > 0 && (
              <Badge className="ml-2 bg-purple-600 text-white h-5 w-5 p-0 flex items-center justify-center">
                {activeFilterCount}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>

        <PopoverContent 
          align="start" 
          className={`
            ${style.bgSecondary} 
            border ${style.borderDefault} 
            ${style.shadow.modal}
            w-[480px] p-0
          `}
          style={{ backdropFilter: style.backdropBlur }}
        >
          <div className={`px-4 py-3 border-b ${style.borderDefault} flex items-center justify-between`}>
            <h3 className={`${style.textPrimary}`}>Advanced Filters</h3>
            {activeFilterCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className={`${style.textSecondary} hover:${style.textPrimary} h-7 text-xs`}
              >
                <X className="w-3.5 h-3.5 mr-1.5" />
                Clear All
              </Button>
            )}
          </div>

          <div className="max-h-[500px] overflow-y-auto p-4 space-y-4">
            {/* Saved Presets */}
            {presets.length > 0 && (
              <div className="space-y-2">
                <Label className={`text-xs ${style.textSecondary} uppercase tracking-wider`}>
                  Saved Presets
                </Label>
                <div className="space-y-1.5">
                  {presets.map(preset => (
                    <div
                      key={preset.id}
                      className={`
                        flex items-center gap-2 p-2 
                        ${style.bgTertiary} 
                        ${style.borderRadius.button}
                        border ${style.borderDefault}
                        hover:border-purple-500
                        transition-all
                        group
                      `}
                    >
                      <button
                        onClick={() => togglePresetFavorite(preset.id)}
                        className="shrink-0"
                      >
                        <Star
                          className={`w-3.5 h-3.5 transition-colors ${
                            preset.isFavorite
                              ? 'fill-yellow-400 text-yellow-400'
                              : `${style.textMuted} hover:text-yellow-400`
                          }`}
                        />
                      </button>
                      <button
                        onClick={() => loadPreset(preset)}
                        className={`flex-1 text-left text-sm ${style.textPrimary}`}
                      >
                        {preset.name}
                      </button>
                      <button
                        onClick={() => deletePreset(preset.id)}
                        className={`
                          ${style.textMuted} 
                          hover:${style.statusError.replace('bg-', 'text-')}
                          opacity-0 group-hover:opacity-100
                          transition-opacity
                        `}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Category Filter */}
            {availableFilters.categories && (
              <div className="space-y-2">
                <Label className={`text-xs ${style.textSecondary} uppercase tracking-wider`}>
                  Category
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {availableFilters.categories.map(category => (
                    <label
                      key={category}
                      className={`
                        flex items-center gap-2 p-2.5 
                        ${style.bgTertiary} 
                        ${style.borderRadius.button}
                        border ${style.borderDefault}
                        hover:border-purple-500
                        cursor-pointer
                        transition-all
                        ${(filters.category || []).includes(category) ? 'border-purple-500' : ''}
                      `}
                    >
                      <Checkbox
                        checked={(filters.category || []).includes(category)}
                        onCheckedChange={() => toggleArrayFilter('category', category)}
                      />
                      <span className={`text-sm ${style.textPrimary} capitalize`}>
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Approval Status */}
            {availableFilters.approvalStatuses && (
              <div className="space-y-2">
                <Label className={`text-xs ${style.textSecondary} uppercase tracking-wider`}>
                  Approval Status
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {availableFilters.approvalStatuses.map(status => (
                    <label
                      key={status}
                      className={`
                        flex items-center gap-2 p-2.5 
                        ${style.bgTertiary} 
                        ${style.borderRadius.button}
                        border ${style.borderDefault}
                        hover:border-purple-500
                        cursor-pointer
                        transition-all
                        ${(filters.approvalStatus || []).includes(status) ? 'border-purple-500' : ''}
                      `}
                    >
                      <Checkbox
                        checked={(filters.approvalStatus || []).includes(status)}
                        onCheckedChange={() => toggleArrayFilter('approvalStatus', status)}
                      />
                      <span className={`text-sm ${style.textPrimary} capitalize`}>
                        {status.replace('_', ' ')}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Validity Status */}
            {availableFilters.validityStatuses && (
              <div className="space-y-2">
                <Label className={`text-xs ${style.textSecondary} uppercase tracking-wider`}>
                  Validity Status
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {availableFilters.validityStatuses.map(status => (
                    <label
                      key={status}
                      className={`
                        flex items-center gap-2 p-2.5 
                        ${style.bgTertiary} 
                        ${style.borderRadius.button}
                        border ${style.borderDefault}
                        hover:border-purple-500
                        cursor-pointer
                        transition-all
                        ${(filters.validityStatus || []).includes(status) ? 'border-purple-500' : ''}
                      `}
                    >
                      <Checkbox
                        checked={(filters.validityStatus || []).includes(status)}
                        onCheckedChange={() => toggleArrayFilter('validityStatus', status)}
                      />
                      <span className={`text-sm ${style.textPrimary} capitalize`}>
                        {status.replace('_', ' ')}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Uploader Type */}
            {availableFilters.uploaderTypes && (
              <div className="space-y-2">
                <Label className={`text-xs ${style.textSecondary} uppercase tracking-wider`}>
                  Uploaded By
                </Label>
                <div className="grid grid-cols-3 gap-2">
                  {availableFilters.uploaderTypes.map(type => (
                    <label
                      key={type}
                      className={`
                        flex items-center gap-2 p-2.5 
                        ${style.bgTertiary} 
                        ${style.borderRadius.button}
                        border ${style.borderDefault}
                        hover:border-purple-500
                        cursor-pointer
                        transition-all
                        ${(filters.uploaderType || []).includes(type) ? 'border-purple-500' : ''}
                      `}
                    >
                      <Checkbox
                        checked={(filters.uploaderType || []).includes(type)}
                        onCheckedChange={() => toggleArrayFilter('uploaderType', type)}
                      />
                      <span className={`text-sm ${style.textPrimary} capitalize`}>
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Save Preset Section */}
          <div className={`px-4 py-3 border-t ${style.borderDefault} ${style.bgTertiary}`}>
            <AnimatePresence>
              {showPresetInput ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-2"
                >
                  <Input
                    placeholder="Preset name..."
                    value={newPresetName}
                    onChange={(e) => setNewPresetName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && savePreset()}
                    className={`${style.bgSecondary} border ${style.borderDefault} ${style.textPrimary}`}
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={savePreset}
                      disabled={!newPresetName.trim()}
                      className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      <Save className="w-3.5 h-3.5 mr-1.5" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setShowPresetInput(false);
                        setNewPresetName('');
                      }}
                      className={`${style.textSecondary} hover:${style.textPrimary}`}
                    >
                      Cancel
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowPresetInput(true)}
                  disabled={activeFilterCount === 0}
                  className={`w-full ${style.textSecondary} hover:${style.textPrimary}`}
                >
                  <Save className="w-3.5 h-3.5 mr-2" />
                  Save Current Filters as Preset
                </Button>
              )}
            </AnimatePresence>
          </div>
        </PopoverContent>
      </Popover>

      {/* Active Filter Summary */}
      {activeFilterCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full mt-2 left-0 flex flex-wrap gap-2"
        >
          {filters.category?.map(cat => (
            <Badge
              key={cat}
              className={`${style.bgSecondary} ${style.textPrimary} border ${style.borderDefault} pr-1`}
            >
              Category: {cat}
              <button
                onClick={() => toggleArrayFilter('category', cat)}
                className="ml-1.5 hover:bg-red-500 hover:text-white rounded-sm p-0.5 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {filters.approvalStatus?.map(status => (
            <Badge
              key={status}
              className={`${style.bgSecondary} ${style.textPrimary} border ${style.borderDefault} pr-1`}
            >
              Status: {status}
              <button
                onClick={() => toggleArrayFilter('approvalStatus', status)}
                className="ml-1.5 hover:bg-red-500 hover:text-white rounded-sm p-0.5 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </motion.div>
      )}
    </div>
  );
}
